import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { AuthShell } from '@/components/AuthShell';
import { Turnstile } from '@/components/Turnstile';
import { engine } from '@/lib/engine';
import { sessionToken } from '@/lib/session';

export const metadata: Metadata = {
  title: 'Log in',
  alternates: { canonical: '/login' },
  robots: { index: false, follow: true },
};

const ERRORS: Record<string, string> = {
  invalid: 'That login or password is not correct.',
  blocked: 'This account is temporarily blocked. Please contact info@openinkhub.io.',
  rate: 'Too many attempts. Please wait a few minutes and try again.',
  check: 'The security check did not pass. Please try again.',
  expired: 'Your session ended. Please log in again.',
  down: 'We could not reach the server. Please try again in a moment.',
};

export default async function Page({ searchParams }: { searchParams: Promise<{ e?: string; ok?: string }> }) {
  const { e, ok } = await searchParams;
  // Only skip the form when the Engine still accepts the saved session (a stale cookie must not cause a redirect loop).
  const saved = await sessionToken();
  if (saved && !e && (await engine('/api/v1/portal/me', { token: saved })).ok) redirect('/panel');
  const error = e ? ERRORS[e] : '';
  return (
    <AuthShell mode="login">
      <h1 className="auth-title">Welcome back</h1>
      <p className="auth-lead">Log in with your email or login name.</p>
      {error && <p className="form-error" role="alert">{error}</p>}
      {ok === 'reset' && !error && <p className="form-ok" role="status">Your password was changed. Log in with the new password.</p>}
      <form method="post" action="/api/login" className="form">
        <label htmlFor="identifier">Email or login name</label>
        <input id="identifier" name="identifier" type="text" autoComplete="username" required maxLength={120} />
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required maxLength={200} />
        <Turnstile siteKey={process.env.TURNSTILE_SITE_KEY || ''} />
        <button className="btn btn-primary" type="submit">Log in</button>
      </form>
      <p className="muted-note">New to Openink Hub? <Link href="/signup">Sign up</Link>. <Link href="/forgot-password">Forgot your password?</Link></p>
    </AuthShell>
  );
}
