import type { Metadata } from 'next';
import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { PanelNav } from '@/components/PanelNav';
import { requireCustomer } from '@/lib/session';

export const metadata: Metadata = {
  title: { default: 'Customer panel', template: '%s \u00b7 Openink Hub' },
  robots: { index: false, follow: false },
};
export const dynamic = 'force-dynamic';

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const { me } = await requireCustomer();
  return (
    <div className="panel">
      <header className="panel-top">
        <div className="panel-bar">
          <Link href="/panel" aria-label="Openink Hub panel"><Logo /></Link>
          <div className="panel-user">
            <span className="who"><b>{me.companyName}</b>{me.loginEmail ? <small>{me.loginEmail}</small> : null}</span>
            <form method="post" action="/api/logout"><button className="btn btn-ghost btn-sm" type="submit">Log out</button></form>
          </div>
        </div>
      </header>
      <div className="panel-body">
        <aside className="panel-side"><PanelNav /></aside>
        <main id="main" className="panel-main">{children}</main>
      </div>
    </div>
  );
}
