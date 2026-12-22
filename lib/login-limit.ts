import 'server-only';

// Visitor limit for the log-in form on this server (the Engine limits wrong passwords per login as well): 20 sign-in tries per
// 15 minutes from one address. In memory; a restart only lets a visitor try again.
const hits = new Map<string, number[]>();
export function loginLimited(ip: string, now = Date.now()): boolean {
  const recent = (hits.get(ip) || []).filter((t) => now - t < 15 * 60_000);
  if (recent.length >= 20) { hits.set(ip, recent); return true; }
  recent.push(now); hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return false;
}
