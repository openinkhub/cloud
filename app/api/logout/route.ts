import { NextRequest, NextResponse } from 'next/server';
import { SESSION_COOKIE } from '@/lib/session';

export async function POST(req: NextRequest) {
  const o = req.headers.get('origin');
  if (o) { try { if (new URL(o).host !== req.headers.get('host')) return NextResponse.redirect(new URL('/login', req.url), 303); } catch { /* ignore */ } }
  const res = NextResponse.redirect(new URL('/login', req.url), 303);
  res.cookies.set(SESSION_COOKIE, '', { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 0 });
  return res;
}
