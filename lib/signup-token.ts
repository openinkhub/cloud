import 'server-only';
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'crypto';
import type { NextRequest } from 'next/server';

// Sign-up proof: a signed, httpOnly cookie issued when the sign-up page loads. A sign-up is accepted only with a cookie that
//  - carries our signature (made with a server-only key),
//  - is at least MIN_AGE_MS old (people take a few seconds to type; scripts do not wait) and at most MAX_AGE_MS old,
//  - was issued to the same address and browser that is now submitting,
//  - has not been used for a sign-up before (single use).
export const SIGNUP_COOKIE = 'oh_signup';
export const MIN_AGE_MS = 3000;
export const MAX_AGE_MS = 2 * 3600_000;

const key = () => createHash('sha256').update('openink-signup-cookie:' + (process.env.SIGNUP_COOKIE_SECRET || process.env.ENGINE_API_KEY || 'dev-only')).digest();
const bind = (ip: string, ua: string) => createHash('sha256').update(ip + '|' + ua).digest('hex').slice(0, 24);
const sign = (payload: string) => createHmac('sha256', key()).update(payload).digest('base64url');

export function clientIp(req: NextRequest) { return (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || req.headers.get('x-real-ip') || 'unknown'; }
export function clientUa(req: NextRequest) { return (req.headers.get('user-agent') || '').slice(0, 200); }

export function issue(req: NextRequest, now = Date.now()) {
  const payload = `${now}.${randomBytes(12).toString('base64url')}.${bind(clientIp(req), clientUa(req))}`;
  return `${payload}.${sign(payload)}`;
}

const used = new Map<string, number>(); // nonce -> expiry (this server only; the single-use rule resets on restart, the other checks still hold)
function prune(now: number) { if (used.size > 5000) for (const [k, e] of used) if (e < now) used.delete(k); }

export type TokenCheck = { ok: true; nonce: string } | { ok: false; reason: 'missing' | 'invalid' | 'early' | 'expired' | 'used' | 'mismatch' };
export function check(req: NextRequest, now = Date.now()): TokenCheck {
  const raw = req.cookies.get(SIGNUP_COOKIE)?.value || '';
  const parts = raw.split('.');
  if (parts.length !== 4) return { ok: false, reason: raw ? 'invalid' : 'missing' };
  const [iat, nonce, b, sig] = parts;
  const payload = `${iat}.${nonce}.${b}`;
  const want = Buffer.from(sign(payload)); const got = Buffer.from(sig);
  if (want.length !== got.length || !timingSafeEqual(want, got)) return { ok: false, reason: 'invalid' };
  const age = now - Number(iat);
  if (!(age >= 0)) return { ok: false, reason: 'invalid' };
  if (age < MIN_AGE_MS) return { ok: false, reason: 'early' };
  if (age > MAX_AGE_MS) return { ok: false, reason: 'expired' };
  if (b !== bind(clientIp(req), clientUa(req))) return { ok: false, reason: 'mismatch' };
  if (used.has(nonce)) return { ok: false, reason: 'used' };
  return { ok: true, nonce };
}
export function consume(nonce: string, now = Date.now()) { prune(now); used.set(nonce, now + MAX_AGE_MS); }
