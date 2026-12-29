import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { StatusChip } from '@/components/StatusChip';
import { engine } from '@/lib/engine';
import { fmtDate, layerHeading, layersScope } from '@/lib/layers';
import { getLayers } from '@/lib/panel-data';
import { safeHtml } from '@/lib/safe-html';
import { requireCustomer } from '@/lib/session';

export const metadata: Metadata = { title: 'Layer' };

const PROFILE: Record<number, string> = { 1: 'User login & month context', 2: 'Onboarding & profile ownership', 3: 'Business / profile resolution' };

export default async function Page({ params, searchParams }: { params: Promise<{ n: string }>; searchParams: Promise<{ month?: string }> }) {
  const { n } = await params;
  const layerNo = Number(n);
  if (!Number.isInteger(layerNo) || layerNo < 1 || layerNo > 59) notFound();
  const { token, me } = await requireCustomer();
  const { month } = await searchParams;
  const m = month && /^M\d{1,2}$/i.test(month) ? month : undefined;
  const list = await getLayers(token, m);
  const row = list.ok ? list.data.layers.find((l) => l.layer === layerNo && l.applicable) : undefined;
  if (!row) notFound(); // not part of this customer's plan or month

  let body: React.ReactNode;
  if (layerNo <= 3) {
    body = (
      <dl className="kv">
        <dt>Company</dt><dd>{me.companyName}</dd>
        <dt>Website</dt><dd>{me.website || '\u2014'}</dd>
        <dt>Login</dt><dd>{me.loginEmail || '\u2014'}</dd>
        <dt>Contact</dt><dd>{[me.contactName, me.contactEmail, me.contactPhone].filter(Boolean).join(' \u00b7 ') || '\u2014'}</dd>
        <dt>Onboarding</dt><dd>{me.onboardingCompleted ? 'Completed' : 'Not completed yet'}</dd>
        <dt>Account created</dt><dd>{fmtDate(me.actDate) || '\u2014'}</dd>
      </dl>
    );
  } else if (!me.wpUserId) {
    body = <p>Your results are being linked to your new account. Please check back shortly or write to info@openinkhub.io.</p>;
  } else {
    const r = await engine<any>(`/api/v1/wp-sync/customers/${encodeURIComponent(me.wpUserId)}/layers/${layerNo}${m || list.ok && list.data.month ? `?month=${encodeURIComponent(m || (list.ok ? list.data.month! : ''))}` : ''}`, { apiKey: true });
    if (!r.ok) body = <p className="form-error" role="alert">This layer could not be loaded right now. {r.message}</p>;
    else if (typeof r.data?.html === 'string' && r.data.html.trim()) body = <div className="layer-html" dangerouslySetInnerHTML={{ __html: safeHtml(r.data.html) }} />;
    else {
      const have = r.data?.published ?? r.data?.total ?? null;
      body = <p>Results will appear here when this layer is complete.{have != null && r.data?.expected ? ` Progress: ${have} of ${r.data.expected}.` : ''}</p>;
    }
  }
  return (
    <>
      <p className="crumb">{layersScope(me).single ? <Link href="/panel">&larr; Dashboard</Link> : <Link href={`/panel/layers${row ? `?month=${list.ok ? list.data.month : ''}` : ''}`}>&larr; {layersScope(me).nav}</Link>}</p>
      <div className="phead"><h1 className="ptitle">{layerHeading(row)}</h1><StatusChip status={row.status} /></div>
      {layerNo <= 3 && <p className="muted-note">{PROFILE[layerNo]}</p>}
      <section className="card pcard">{body}</section>
    </>
  );
}
