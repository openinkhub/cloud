import { NextRequest, NextResponse } from 'next/server';
import { engine } from '@/lib/engine';
import { seeOther } from '@/lib/redirect';
import { SESSION_COOKIE, SESSION_MAX_AGE } from '@/lib/session';
import { clientIp } from '@/lib/signup-token';
import { loginLimited } from '@/lib/login-limit';

// Same-site form post only (no JavaScript needed). The Engine checks the password; a customer token comes back and is kept in an httpOnly cookie.
function sameOrigin(req: NextRequest) {
  const o = req.headers.get('origin');
  if (!o) { const site = req.headers.get('sec-fetch-site'); return !site || site === 'same-origin' || site === 'none'; } // a browser that names another site is refused
  try { return new URL(o).host === req.headers.get('host'); } catch { return false; }
}
const back = (_req: NextRequest, to: string) => seeOther(to);

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return back(req, '/login?e=invalid');
  const form = await req.formData();
  const identifier = String(form.get('identifier') || '').trim().slice(0, 120);
  const password = String(form.get('password') || '').slice(0, 200);
  if (!identifier || !password) return back(req, '/login?e=invalid');
  const ip = clientIp(req);
  if (loginLimited(ip)) return back(req, '/login?e=rate');
  const cfToken = String(form.get('cf-turnstile-response') || '').slice(0, 2048);
  // The shared key lets the Engine trust the visitor address and the bot-check answer that this server passes on.
  const r = await engine<{ token: string }>('/api/v1/portal/login', { method: 'POST', apiKey: true, body: { identifier, password, clientIp: ip, cfToken } });
  if (!r.ok) {
    if (r.status === 429) return back(req, '/login?e=rate');
    if (r.status === 0 || r.status >= 500) return back(req, '/login?e=down');
    if (r.status === 400 && /security check/i.test(r.message)) return back(req, '/login?e=check');
    return back(req, /blocked/i.test(r.message) ? '/login?e=blocked' : '/login?e=invalid');
  }
  const res = back(req, '/panel');
  res.cookies.set(SESSION_COOKIE, r.data.token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: SESSION_MAX_AGE });
  return res;
}
