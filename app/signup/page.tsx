import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';

export const metadata: Metadata = {
  title: 'Sign up',
  alternates: { canonical: '/signup' },
  robots: { index: true, follow: true },
};

// Placeholder until the customer accounts API is connected (Engine /api/v1/portal).
export default function Page() {
  return (
    <>
      <Header />
      <main id="main" className="simple">
        <div className="wrap">
          <div className="card">
            <h1 style={{ fontSize: '1.8rem' }}>Sign up</h1>
            <p>Sign-up is opening soon. To start your onboarding now, write to info@openinkhub.io or call +91 7004411727.</p>
            <Link className="btn btn-ghost" href="/">Back to home</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
