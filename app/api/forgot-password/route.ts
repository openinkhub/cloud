import { NextRequest } from 'next/server';
import { engine } from '@/lib/engine';
import { seeOther } from '@/lib/redirect';
import { sameOrigin } from '@/lib/same-origin';
import { clientIp } from '@/lib/signup-token';
import { loginLimited } from '@/lib/login-limit';

// "Forgot password" form: asks the Engine to email a reset link. The visitor always sees the same answer.
export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return seeOther('/forgot-password?e=invalid');
  const form = await req.formData();
  const identifier = String(form.get('identifier') || '').trim().slice(0, 120);
  if (!identifier) return seeOther('/forgot-password?e=invalid');
  const ip = clientIp(req);
  if (loginLimited(ip)) return seeOther('/forgot-password?e=rate');
  const cfToken = String(form.get('cf-turnstile-response') || '').slice(0, 2048);
  const r = await engine('/api/v1/portal/password/forgot', { method: 'POST', apiKey: true, body: { identifier, clientIp: ip, cfToken } });
  if (r.ok) return seeOther('/forgot-password?sent=1');
  if (r.status === 429) return seeOther('/forgot-password?e=rate');
  if (r.status === 400 && /security check/i.test(r.message)) return seeOther('/forgot-password?e=check');
  return seeOther('/forgot-password?e=down');
}
