import { NextRequest, NextResponse } from 'next/server';
import { engine } from '@/lib/engine';
import { sameOrigin } from '@/lib/same-origin';
import { SESSION_COOKIE, SESSION_MAX_AGE, sessionToken } from '@/lib/session';

// Change password while signed in. The Engine ends every older session and returns a fresh token for this browser.
export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return NextResponse.json({ ok: false, message: 'Request not allowed.' }, { status: 403 });
  const token = await sessionToken();
  if (!token) return NextResponse.json({ ok: false, message: 'Please log in again.' }, { status: 401 });
  let b: any = null;
  try { b = await req.json(); } catch { return NextResponse.json({ ok: false, message: 'Invalid request.' }, { status: 400 }); }
  const r = await engine<{ token: string }>('/api/v1/portal/password/change', { token, method: 'POST', body: { current: String(b?.current ?? '').slice(0, 200), next: String(b?.next ?? '').slice(0, 200) } });
  if (!r.ok) {
    if (r.status === 401) return NextResponse.json({ ok: false, message: 'Please log in again.' }, { status: 401 });
    if (r.status === 400) return NextResponse.json({ ok: false, message: r.message }, { status: 400 });
    if (r.status === 429) return NextResponse.json({ ok: false, message: 'Too many wrong attempts. Please wait a few minutes.' }, { status: 429 });
    console.error('password change failed', r.status, r.message);
    return NextResponse.json({ ok: false, message: 'We could not change the password right now. Please try again in a moment.' }, { status: 502 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, r.data.token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: SESSION_MAX_AGE });
  return res;
}
