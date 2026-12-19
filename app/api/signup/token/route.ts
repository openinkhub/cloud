import { NextRequest, NextResponse } from 'next/server';
import { SIGNUP_COOKIE, MAX_AGE_MS, clientIp, issue } from '@/lib/signup-token';

// Called by the sign-up page when it loads: hands the browser its signed, single-use sign-up cookie.
const hits = new Map<string, number[]>();
export async function GET(req: NextRequest) {
  const ip = clientIp(req); const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 3600_000);
  if (recent.length >= 60) return NextResponse.json({ ok: false }, { status: 429 });
  recent.push(now); hits.set(ip, recent); if (hits.size > 5000) hits.clear();
  const res = NextResponse.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } });
  res.cookies.set(SIGNUP_COOKIE, issue(req), { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/api/signup', maxAge: Math.floor(MAX_AGE_MS / 1000) });
  return res;
}
