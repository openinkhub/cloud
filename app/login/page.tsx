import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';

export const metadata: Metadata = {
  title: 'Log in',
  alternates: { canonical: '/login' },
  robots: { index: false, follow: true },
};

// Placeholder until the customer accounts API is connected (Engine /api/v1/portal).
export default function Page() {
  return (
    <>
      <Header />
      <main id="main" className="simple">
        <div className="wrap">
          <div className="card">
            <h1 style={{ fontSize: '1.8rem' }}>Log in</h1>
            <p>Customer sign-in is being connected. Please check back shortly, or write to info@openinkhub.io.</p>
            <Link className="btn btn-ghost" href="/">Back to home</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
