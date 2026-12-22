import { NextRequest, NextResponse } from 'next/server';
import { engine } from '@/lib/engine';
import { sameOrigin } from '@/lib/same-origin';
import { clientIp } from '@/lib/signup-token';

// Sets the new password from the emailed link (the link token is checked by the Engine).
export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return NextResponse.json({ ok: false, message: 'Request not allowed.' }, { status: 403 });
  let b: any = null;
  try { b = await req.json(); } catch { return NextResponse.json({ ok: false, message: 'Invalid request.' }, { status: 400 }); }
  const r = await engine('/api/v1/portal/password/reset', { method: 'POST', apiKey: true, body: { token: String(b?.token ?? '').slice(0, 100), password: String(b?.password ?? '').slice(0, 200), clientIp: clientIp(req) } });
  if (r.ok) return NextResponse.json({ ok: true });
  if (r.status === 400) return NextResponse.json({ ok: false, message: r.message }, { status: 400 });
  if (r.status === 429) return NextResponse.json({ ok: false, message: 'Too many attempts. Please try again later.' }, { status: 429 });
  console.error('password reset failed', r.status, r.message);
  return NextResponse.json({ ok: false, message: 'We could not save the password right now. Please try again in a moment.' }, { status: 502 });
}
