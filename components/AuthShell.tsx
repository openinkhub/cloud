import Link from 'next/link';
import type { ReactNode } from 'react';
import { VisibilityBoard } from './VisibilityBoard';
import { EMAIL, PHONE_DISPLAY, PHONE_TEL } from '@/lib/site';

// Split-screen shell for log in and sign up: brand panel (navy) on the left, the form on the right.
export function AuthShell({ mode, children }: { mode: 'login' | 'signup'; children: ReactNode }) {
  const signup = mode === 'signup';
  return (
    <div className="auth">
    <main id="main" className="auth-body">
      <aside className="auth-brand">
        <Link href="/" className="auth-logo" aria-label="Openink Hub home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" width={38} height={38} alt="" aria-hidden="true" />
          <span>Openink <b>Hub</b></span>
        </Link>
        <div className="auth-copy">
          <p className="auth-eyebrow">{signup ? 'Start in three days' : 'Your customer panel'}</p>
          <h2 className="auth-line">{signup ? <>Be the answer, <em>not just a result.</em></> : <>Every month of your SEO, <em>in one place.</em></>}</h2>
          <p className="auth-sub">{signup ? 'Create your account, choose your service and finish a short onboarding. We start the work from your registration date.' : 'Sign in to follow the work finished for your business, the links published and your monthly report.'}</p>
          {signup ? (
            <ol className="auth-steps" aria-label="What happens next">
              <li><b>Sign up</b><span>Email, password, mobile and website.</span></li>
              <li><b>Choose a service</b><span>Backlinks or an SEO plan.</span></li>
              <li><b>Onboard</b><span>Share your profile; work begins.</span></li>
            </ol>
          ) : (
            <VisibilityBoard />
          )}
        </div>
      </aside>
      <section className="auth-side">
        <div className="auth-top"><Link href="/">&larr; Back to home</Link></div>
        <div className="auth-card2">{children}</div>
      </section>
    </main>
    <footer className="auth-footer">
      <div className="af-contact">
        <strong>Openink Hub</strong>
        <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </div>
      <nav className="af-links" aria-label="Legal">
        <Link href="/privacy-policy">Privacy Policy</Link>
        <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
        <Link href="/refund-and-cancellation">Refund &amp; Cancellation</Link>
      </nav>
      <span className="af-copy">&copy; {new Date().getFullYear()} Openink Hub. All rights reserved.</span>
    </footer>
    </div>
  );
}
