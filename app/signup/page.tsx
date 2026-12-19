import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthShell } from '@/components/AuthShell';
import { SignupForm } from '@/components/SignupForm';

export const metadata: Metadata = {
  title: 'Sign up',
  description: 'Request your Openink Hub account: AI SEO, AEO and GEO with a 3-day onboarding.',
  alternates: { canonical: '/signup' },
  robots: { index: true, follow: true },
};

export default function Page() {
  return (
    <AuthShell mode="signup">
      <h1 className="auth-title">Create your account</h1>
      <SignupForm />
      <p className="muted-note">Already a customer? <Link href="/login">Log in</Link>.</p>
    </AuthShell>
  );
}
