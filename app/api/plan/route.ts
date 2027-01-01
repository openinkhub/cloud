import { NextRequest, NextResponse } from 'next/server';
import { engine } from '@/lib/engine';
import { sessionToken } from '@/lib/session';

function sameOrigin(req: NextRequest) {
  const o = req.headers.get('origin');
  if (!o) return false;
  try { return new URL(o).host === req.headers.get('host'); } catch { return false; }
}

// First-login service choice for the signed-in customer (the Engine reads the customer from the token, never from the request).
export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return NextResponse.json({ ok: false, message: 'Request not allowed.' }, { status: 403 });
  const token = await sessionToken();
  if (!token) return NextResponse.json({ ok: false, message: 'Please log in again.' }, { status: 401 });
  let b: any = null;
  try { b = await req.json(); } catch { return NextResponse.json({ ok: false, message: 'Invalid request.' }, { status: 400 }); }
  const r = await engine<any>('/api/v1/portal/plan', { token, method: 'POST', body: { plan: String(b?.plan ?? '').slice(0, 40), plans: Array.isArray(b?.plans) ? b.plans.slice(0, 12).map((x: unknown) => String(x).slice(0, 40)) : undefined } });
  if (r.ok) return NextResponse.json({ ok: true, ...r.data });
  if (r.status === 409) return NextResponse.json({ ok: false, message: r.message }, { status: 409 });
  console.error('plan choice failed', r.status, r.message);
  return NextResponse.json({ ok: false, message: r.status === 0 ? 'The service did not answer in time. Reload this page to see whether your choice was saved.' : 'We could not save your choice right now. Reload this page, then try again.' }, { status: r.status || 502 });
}
