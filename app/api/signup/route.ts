import { NextRequest, NextResponse } from 'next/server';
import { engine } from '@/lib/engine';
import { SESSION_COOKIE, SESSION_MAX_AGE } from '@/lib/session';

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
  const pick = (k: string, n: number) => String(b?.[k] ?? '').slice(0, n);
  const email = pick('email', 160).trim();
  const password = pick('password', 100);
  const r = await engine('/api/v1/portal/signup', { method: 'POST', body: { email, password, phone: pick('phone', 30), website: pick('website', 200), hp: pick('hp', 50) } });
  if (!r.ok) {
    if (r.status === 400 || r.status === 409) return NextResponse.json({ ok: false, message: r.message, exists: r.status === 409 }, { status: r.status });
    if (r.status === 429) return NextResponse.json({ ok: false, message: 'Too many requests. Please try again later.' }, { status: 429 });
    return NextResponse.json({ ok: false, message: 'We could not create your account right now. Please try again, or write to info@openinkhub.io.' }, { status: 502 });
  }
  const l = await engine<{ token: string }>('/api/v1/portal/login', { method: 'POST', body: { identifier: email, password } });
  const res = NextResponse.json({ ok: true, loggedIn: l.ok });
  if (l.ok) res.cookies.set(SESSION_COOKIE, l.data.token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: SESSION_MAX_AGE });
  return res;
}
