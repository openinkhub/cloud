import type { Metadata } from 'next';
import Link from 'next/link';
import { StatusChip } from '@/components/StatusChip';
import { GROUPS, fmtDate, layerHeading, layersScope, offPageGroup } from '@/lib/layers';
import { getLayers } from '@/lib/panel-data';
import { requireCustomer } from '@/lib/session';

export async function generateMetadata(): Promise<Metadata> {
  const { me } = await requireCustomer();
  return { title: layersScope(me).title };
}

export default async function Page({ searchParams }: { searchParams: Promise<{ month?: string }> }) {
  const { token, me } = await requireCustomer();
  const { month } = await searchParams;
  const scope = layersScope(me);
  const r = await getLayers(token, month && /^M\d{1,2}$/i.test(month) ? month : undefined);
  if (!r.ok) return <><h1 className="ptitle">{scope.title}</h1><p className="form-error" role="alert">Your layers could not be loaded right now. {r.message}</p></>;
  const { months, month: cur, layers, locked } = r.data;
  const shown = layers.filter((l) => l.applicable);
  const hidden = layers.length - shown.length;
  return (
    <>
      <div className="phead">
        <h1 className="ptitle">{scope.title}</h1>
        {months.length > 1 && (
          <nav className="months" aria-label="Month">
            {months.map((m) => <Link key={m.code} href={`/panel/layers?month=${m.code}`} className={m.code === cur ? 'on' : ''} aria-current={m.code === cur ? 'page' : undefined}>{m.code}</Link>)}
          </nav>
        )}
      </div>
      <p className="muted-note">{cur ? `Month ${cur}` : ''}{months.find((m) => m.code === cur)?.start ? ` \u00b7 ${fmtDate(months.find((m) => m.code === cur)!.start)} to ${fmtDate(months.find((m) => m.code === cur)!.end)}` : ''}. Open a layer once it is done to see its results.</p>
      {locked && (
        <section className="card pcard" role="status">
          <h2>Awaiting payment</h2>
          <p>{locked.note}</p>
          <p className="muted-note">Your results for this month appear here as soon as the payment is recorded. See <Link href="/panel/billing">Billing</Link> or write to info@openinkhub.io.</p>
        </section>
      )}
      {!shown.length && (
        <section className="card pcard">
          <p>{me.servicePlan === 'gmb' ? 'Your GMB Profile service is active. Our team sets up your Google Business Profile and will contact you. There are no layers for this service.' : 'No layers are scheduled yet. They appear here as soon as your month cycle starts.'}</p>
        </section>
      )}
      {GROUPS.map((g0) => {
        const g = g0.id === 'offpage' ? offPageGroup(g0, me.backlinkPlan, me.guestPostLayer) : g0;
        const rows = shown.filter((l) => l.layer >= g.from && l.layer <= g.to);
        if (!rows.length) return null;
        const done = rows.filter((l) => l.status === 'done').length;
        return (
          <section key={g.id} className="card pcard" aria-labelledby={`g-${g.id}`}>
            <div className="phead"><div><h2 id={`g-${g.id}`}>{g.title}</h2><p className="muted-note">{g.note}</p></div><span className="count">{done} / {rows.length} done</span></div>
            <ul className="plist">
              {rows.map((l) => (
                <li key={l.layer}>
                  <span className="lno">L{l.layer}</span>
                  <span className="lname">
                    {l.built ? <Link href={`/panel/layers/${l.layer}${cur ? `?month=${cur}` : ''}`}>{layerHeading(l)}</Link> : layerHeading(l)}
                  </span>
                  <StatusChip status={l.status} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      {hidden > 0 && <p className="muted-note">{hidden} layer{hidden === 1 ? ' is' : 's are'} not part of this month or your plan.</p>}
    </>
  );
}
