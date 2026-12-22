import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthShell } from '@/components/AuthShell';
import { Turnstile } from '@/components/Turnstile';

export const metadata: Metadata = { title: 'Forgot password', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

const ERRORS: Record<string, string> = {
  invalid: 'Please enter your email or login name.',
  rate: 'Too many requests. Please wait a while and try again.',
  check: 'The security check did not pass. Please try again.',
  down: 'We could not reach the server. Please try again in a moment.',
};

export default async function Page({ searchParams }: { searchParams: Promise<{ e?: string; sent?: string }> }) {
  const { e, sent } = await searchParams;
  const error = e ? ERRORS[e] : '';
  return (
    <AuthShell mode="login">
      <h1 className="auth-title">Forgot your password?</h1>
      {sent ? (
        <>
          <p className="form-ok" role="status">If that login belongs to an account, we have sent a link to its email address. It works once and for one hour. Check your spam folder too.</p>
          <p className="muted-note"><Link href="/login">Back to log in</Link></p>
        </>
      ) : (
        <>
          <p className="auth-lead">Enter your email or login name. We email you a link to choose a new password.</p>
          {error && <p className="form-error" role="alert">{error}</p>}
          <form method="post" action="/api/forgot-password" className="form">
            <label htmlFor="identifier">Email or login name</label>
            <input id="identifier" name="identifier" type="text" autoComplete="username" required maxLength={120} />
            <Turnstile siteKey={process.env.TURNSTILE_SITE_KEY || ''} />
            <button className="btn btn-primary" type="submit">Email me a reset link</button>
          </form>
          <p className="muted-note"><Link href="/login">Back to log in</Link>. No email arriving? Write to info@openinkhub.io.</p>
        </>
      )}
    </AuthShell>
  );
}
