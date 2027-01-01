import type { Metadata } from 'next';
import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { PanelNav } from '@/components/PanelNav';
import { OnboardingPending } from '@/components/OnboardingPending';
import { PlanChooser, type PlanItem } from '@/components/PlanChooser';
import { engine } from '@/lib/engine';
import { layersScope } from '@/lib/layers';
import { requireCustomer } from '@/lib/session';

export const metadata: Metadata = {
  title: { default: 'Customer panel', template: '%s \u00b7 Openink Hub' },
  robots: { index: false, follow: false },
};
export const dynamic = 'force-dynamic';

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const { me, token } = await requireCustomer();
  // First-login gates: choose a service, then (Business Profile and SEO plans only) finish onboarding. Until then nothing else is shown.
  let gate: React.ReactNode = null;
  if (me.status === 'paused' || me.onHold) {
    gate = (
      <div className="notice" role="status">
        <p><strong>Your account is on hold.</strong> Your Layers and bills appear here again as soon as it is resumed.{me.holdNote ? ' ' + me.holdNote : ''}</p>
        <p>For help write to info@openinkhub.io.</p>
      </div>
    );
  } else if (me.needsPlan) {
    const r = await engine<PlanItem[]>('/api/v1/portal/plans', { token });
    gate = r.ok ? <PlanChooser plans={r.data} /> : <p className="form-error" role="alert">The services could not be loaded right now. {r.message}</p>;
  } else if (me.onboardingPending) {
    gate = <OnboardingPending url={me.onboardingUrl} label={me.servicePlanLabel || 'your service'} />;
  }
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
        {!gate && <aside className="panel-side"><PanelNav layersLabel={layersScope(me).none ? null : layersScope(me).nav} /></aside>}
        <main id="main" className={`panel-main${gate ? ' gate' : ''}`}>{gate ?? children}</main>
      </div>
    </div>
  );
}
