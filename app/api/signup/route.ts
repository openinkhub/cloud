import { NextRequest, NextResponse } from 'next/server';
import { engine } from '@/lib/engine';
import { SESSION_COOKIE, SESSION_MAX_AGE } from '@/lib/session';
import { SIGNUP_COOKIE, check, clientIp, clientUa, consume } from '@/lib/signup-token';

// Public sign-up: email, password, mobile and website. Each visitor is limited here (the Engine only sees this server).
// On success the visitor is logged in straight away and lands on the service choice.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 3600_000);
  if (recent.length >= 10) return true;
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return false;
}
function sameOrigin(req: NextRequest) {
  const o = req.headers.get('origin');
  if (!o) return false;
  try { return new URL(o).host === req.headers.get('host'); } catch { return false; }
}

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return NextResponse.json({ ok: false, message: 'Request not allowed.' }, { status: 403 });
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
  if (limited(ip)) return NextResponse.json({ ok: false, message: 'Too many requests. Please try again later.' }, { status: 429 });
  let b: any = null;
  try { b = await req.json(); } catch { return NextResponse.json({ ok: false, message: 'Invalid request.' }, { status: 400 }); }
  // The signed cookie from the page load must be present, old enough, from this same browser and unused.
  const tok = check(req);
  if (!tok.ok) {
    const msg = tok.reason === 'early' ? 'Please take a moment to check your details, then press Create my account again.'
      : tok.reason === 'used' ? 'This form was already used. Please reload the page to sign up again.'
      : 'Your sign-up session expired. Please reload the page and try again.';
    return NextResponse.json({ ok: false, message: msg, retry: tok.reason === 'early' }, { status: 400 });
  }
  const pick = (k: string, n: number) => String(b?.[k] ?? '').slice(0, n);
  const email = pick('email', 160).trim();
  const password = pick('password', 100);
  const r = await engine('/api/v1/portal/signup', { method: 'POST', apiKey: true, body: { email, password, phone: pick('phone', 30), website: pick('website', 200), hp: pick('hp', 50), cfToken: pick('cfToken', 2048), clientIp: clientIp(req), clientUa: clientUa(req) } });
  if (!r.ok) {
    if (r.status === 400 || r.status === 409) return NextResponse.json({ ok: false, message: r.message, exists: r.status === 409 }, { status: r.status });
    if (r.status === 429) return NextResponse.json({ ok: false, message: 'Too many requests. Please try again later.' }, { status: 429 });
    return NextResponse.json({ ok: false, message: 'We could not create your account right now. Please try again, or write to info@openinkhub.io.' }, { status: 502 });
  }
  // The bot check was just passed for this sign-up (its answer is single-use), so the automatic sign-in skips it.
  const l = await engine<{ token: string }>('/api/v1/portal/login', { method: 'POST', apiKey: true, body: { identifier: email, password, clientIp: clientIp(req), skipCheck: true } });
  consume(tok.nonce);
  const res = NextResponse.json({ ok: true, loggedIn: l.ok });
  res.cookies.set(SIGNUP_COOKIE, '', { path: '/api/signup', maxAge: 0 });
  if (l.ok) res.cookies.set(SESSION_COOKIE, l.data.token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: SESSION_MAX_AGE });
  return res;
}
