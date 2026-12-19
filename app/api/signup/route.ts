import { NextRequest, NextResponse } from 'next/server';
import { engine } from '@/lib/engine';

// Public sign-up request. Each visitor is limited here (the Engine only sees this server); the Engine creates a pending, blocked customer.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 3600_000);
  if (recent.length >= 5) return true;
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
  const r = await engine('/api/v1/portal/signup', {
    method: 'POST',
    body: { companyName: pick('companyName', 120), contactName: pick('contactName', 100), email: pick('email', 160), phone: pick('phone', 30), website: pick('website', 200), message: pick('message', 500), hp: pick('hp', 50) },
  });
  if (r.ok) return NextResponse.json({ ok: true });
  if (r.status === 400) return NextResponse.json({ ok: false, message: r.message }, { status: 400 });
  if (r.status === 429) return NextResponse.json({ ok: false, message: 'Too many requests. Please try again later.' }, { status: 429 });
  return NextResponse.json({ ok: false, message: 'We could not send your request right now. Please try again, or write to info@openinkhub.io.' }, { status: 502 });
}
