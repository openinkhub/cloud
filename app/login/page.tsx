import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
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
  expired: 'Your session ended. Please log in again.',
  down: 'We could not reach the server. Please try again in a moment.',
};

export default async function Page({ searchParams }: { searchParams: Promise<{ e?: string }> }) {
  const { e } = await searchParams;
  // Only skip the form when the Engine still accepts the saved session (a stale cookie must not cause a redirect loop).
  const saved = await sessionToken();
  if (saved && !e && (await engine('/api/v1/portal/me', { token: saved })).ok) redirect('/panel');
  const error = e ? ERRORS[e] : '';
  return (
    <>
      <Header />
      <main id="main" className="simple">
        <div className="wrap">
          <div className="card auth-card">
            <h1 style={{ fontSize: '1.8rem' }}>Log in</h1>
            <p>Use the email or login name and the password you already have.</p>
            {error && <p className="form-error" role="alert">{error}</p>}
            <form method="post" action="/api/login" className="form">
              <label htmlFor="identifier">Email or login name</label>
              <input id="identifier" name="identifier" type="text" autoComplete="username" required maxLength={120} />
              <label htmlFor="password">Password</label>
              <input id="password" name="password" type="password" autoComplete="current-password" required maxLength={200} />
              <button className="btn btn-primary" type="submit">Log in</button>
            </form>
            <p className="muted-note">New to Openink Hub? <Link href="/signup">Sign up</Link>. Forgot your password? Write to info@openinkhub.io.</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
