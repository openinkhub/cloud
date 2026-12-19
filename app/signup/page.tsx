import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { SignupForm } from '@/components/SignupForm';

export const metadata: Metadata = {
  title: 'Sign up',
  description: 'Request your Openink Hub account: AI SEO, AEO and GEO with a 3-day onboarding.',
  alternates: { canonical: '/signup' },
  robots: { index: true, follow: true },
};

export default function Page() {
  return (
    <>
      <Header />
      <main id="main" className="simple">
        <div className="wrap">
          <div className="card auth-card">
            <h1 style={{ fontSize: '1.8rem' }}>Sign up</h1>
            <SignupForm />
            <p className="muted-note">Already a customer? <Link href="/login">Log in</Link>.</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
