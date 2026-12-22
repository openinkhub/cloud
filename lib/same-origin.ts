import type { NextRequest } from 'next/server';
// Same-site request only. A browser that names another site (Origin, or Sec-Fetch-Site when there is no Origin) is refused.
export function sameOrigin(req: NextRequest): boolean {
  const o = req.headers.get('origin');
  if (!o) { const site = req.headers.get('sec-fetch-site'); return !site || site === 'same-origin' || site === 'none'; }
  try { return new URL(o).host === req.headers.get('host'); } catch { return false; }
}
