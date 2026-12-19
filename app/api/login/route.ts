import { NextRequest, NextResponse } from 'next/server';
import { engine } from '@/lib/engine';
import { seeOther } from '@/lib/redirect';
import { SESSION_COOKIE, SESSION_MAX_AGE } from '@/lib/session';

// Same-site form post only (no JavaScript needed). The Engine checks the password; a customer token comes back and is kept in an httpOnly cookie.
function sameOrigin(req: NextRequest) {
  const o = req.headers.get('origin');
  if (!o) return true;
  try { return new URL(o).host === req.headers.get('host'); } catch { return false; }
}
const back = (_req: NextRequest, to: string) => seeOther(to);

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return back(req, '/login?e=invalid');
  const form = await req.formData();
  const identifier = String(form.get('identifier') || '').trim().slice(0, 120);
  const password = String(form.get('password') || '').slice(0, 200);
  if (!identifier || !password) return back(req, '/login?e=invalid');
  const r = await engine<{ token: string }>('/api/v1/portal/login', { method: 'POST', body: { identifier, password } });
  if (!r.ok) {
    if (r.status === 429) return back(req, '/login?e=rate');
    if (r.status === 0 || r.status >= 500) return back(req, '/login?e=down');
    return back(req, /blocked/i.test(r.message) ? '/login?e=blocked' : '/login?e=invalid');
  }
  const res = back(req, '/panel');
  res.cookies.set(SESSION_COOKIE, r.data.token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: SESSION_MAX_AGE });
  return res;
}
