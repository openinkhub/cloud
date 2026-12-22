import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthShell } from '@/components/AuthShell';
import { ResetForm } from '@/components/ResetForm';
import { engine } from '@/lib/engine';

export const metadata: Metadata = { title: 'Choose a new password', robots: { index: false, follow: false }, referrer: 'no-referrer' };
export const dynamic = 'force-dynamic';

export default async function Page({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token = '' } = await searchParams;
  let ok = false;
  if (/^[a-f0-9]{64}$/.test(token)) {
    const r = await engine<{ ok: boolean }>(`/api/v1/portal/password/link?token=${token}`, { apiKey: true });
    ok = r.ok && r.data?.ok === true;
  }
  return (
    <AuthShell mode="login">
      {ok ? <ResetForm token={token} /> : (
        <>
          <h1 className="auth-title">This link is not valid any more</h1>
          <p className="auth-lead">Reset links work once and for one hour.</p>
          <p><Link className="btn btn-primary" href="/forgot-password">Get a new link</Link></p>
        </>
      )}
    </AuthShell>
  );
}
