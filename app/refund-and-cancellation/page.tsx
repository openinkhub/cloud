import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { EMAIL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Refund & Cancellation',
  alternates: { canonical: '/refund-and-cancellation' },
  robots: { index: false, follow: true },
};

// Placeholder: the approved text of this policy is added here before launch.
export default function Page() {
  return (
    <>
      <Header />
      <main id="main" className="simple">
        <div className="wrap">
          <div className="card">
            <h1 style={{ fontSize: '1.8rem' }}>Refund & Cancellation</h1>
            <p>This page is being published. For any question in the meantime, write to {EMAIL}.</p>
            <Link className="btn btn-ghost" href="/">Back to home</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
