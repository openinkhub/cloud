import 'server-only';

// Server-side calls to the Openink Engine. Nothing here ever reaches the browser: the customer token lives in an httpOnly cookie
// and the shared Engine key (ENGINE_API_KEY) exists only in the server environment.
const BASE = (process.env.ENGINE_URL || 'https://engine.openinkhub.cloud').replace(/\/+$/, '');

export type EngineResult<T> = { ok: true; status: number; data: T } | { ok: false; status: number; message: string };

export async function engine<T = any>(path: string, opts: { token?: string; apiKey?: boolean; method?: string; body?: unknown } = {}): Promise<EngineResult<T>> {
  const headers: Record<string, string> = { Accept: 'application/json' };
  if (opts.token) headers.Authorization = `Bearer ${opts.token}`;
  if (opts.apiKey) {
    const key = process.env.ENGINE_API_KEY;
    if (!key) return { ok: false, status: 500, message: 'ENGINE_API_KEY is not set on the panel server.' };
    headers['x-api-key'] = key;
  }
  if (opts.body !== undefined) headers['Content-Type'] = 'application/json';
  try {
    const res = await fetch(`${BASE}${path}`, {
      method: opts.method || 'GET',
      headers,
      body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined,
      cache: 'no-store',
      signal: AbortSignal.timeout(20000),
    });
    const text = await res.text();
    let json: any = null;
    try { json = text ? JSON.parse(text) : null; } catch { /* not JSON */ }
    if (!res.ok) return { ok: false, status: res.status, message: (json && (Array.isArray(json.message) ? json.message.join(', ') : json.message)) || res.statusText };
    return { ok: true, status: res.status, data: json as T };
  } catch {
    return { ok: false, status: 0, message: 'The Engine could not be reached.' };
  }
}
