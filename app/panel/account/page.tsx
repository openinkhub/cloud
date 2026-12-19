import type { Metadata } from 'next';
import { Fragment } from 'react';
import { fmtDate } from '@/lib/layers';
import { requireCustomer } from '@/lib/session';

export const metadata: Metadata = { title: 'Account & profile' };

export default async function Page() {
  const { me } = await requireCustomer();
  const rows: [string, string | null][] = [
    ['Company', me.companyName], ['Website', me.website], ['Industry', me.industry], ['About', me.description],
    ['Contact name', me.contactName], ['Contact email', me.contactEmail], ['Phone', me.contactPhone], ['Address', me.address],
    ['Login email', me.loginEmail], ['Login name', me.login], ['Account created', fmtDate(me.actDate) || null],
  ];
  return (
    <>
      <h1 className="ptitle">Account &amp; profile</h1>
      <section className="card pcard">
        <dl className="kv">{rows.map(([k, v]) => <Fragment key={k}><dt>{k}</dt><dd>{v || '\u2014'}</dd></Fragment>)}</dl>
        <p className="muted-note">To change these details, write to info@openinkhub.io. Online editing comes in the next release.</p>
      </section>
    </>
  );
}
