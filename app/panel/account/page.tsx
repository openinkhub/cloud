import type { Metadata } from 'next';
import { Fragment } from 'react';
import { fmtDate } from '@/lib/layers';
import { requireCustomer } from '@/lib/session';
import { ChangePasswordForm } from '@/components/ChangePasswordForm';

const PasswordCard = () => (
  <section className="card pcard">
    <h2>Change password</h2>
    <ChangePasswordForm />
  </section>
);

export const metadata: Metadata = { title: 'Account & profile' };

export default async function Page() {
  const { me } = await requireCustomer();
  const rows: [string, string | null][] = [
    ['Company', me.companyName], ['Website', me.website], ['Industry', me.industry], ['About', me.description],
    ['Contact name', me.contactName], ['Contact email', me.contactEmail], ['Phone', me.contactPhone], ['Address', me.address],
    ['Login email', me.loginEmail], ['Login name', me.login], ['Account created', fmtDate(me.actDate) || null],
  ];
  const sf = me.shortForm;
  if (sf) {
    const acct: [string, string | null][] = [['Company', me.companyName], ['Website', me.website], ['Login email', me.loginEmail], ['Account created', fmtDate(me.actDate) || null]];
    const n = Math.max(sf.pages.length, sf.keywords.length, sf.slots);
    return (
      <>
        <h1 className="ptitle">Account &amp; profile</h1>
        <section className="card pcard">
          <dl className="kv">{acct.map(([k, v]) => <Fragment key={k}><dt>{k}</dt><dd>{v || '\u2014'}</dd></Fragment>)}</dl>
        </section>
        <section className="card pcard">
          <h2>Author details</h2>
          <dl className="kv">{sf.details.map((d) => <Fragment key={d.label}><dt>{d.label}</dt><dd>{d.value || '\u2014'}</dd></Fragment>)}</dl>
        </section>
        <section className="card pcard">
          <h2>Website pages and seed keywords</h2>
          <dl className="kv">{Array.from({ length: n }, (_, i) => <Fragment key={i}><dt>Page {i + 1}</dt><dd>{sf.pages[i] || '\u2014'}{sf.keywords[i] ? ` \u00b7 ${sf.keywords[i]}` : ''}</dd></Fragment>)}</dl>
          <p className="muted-note">To change these details, write to info@openinkhub.io. Online editing comes in the next release.</p>
        </section>
        <PasswordCard />
      </>
    );
  }
  return (
    <>
      <h1 className="ptitle">Account &amp; profile</h1>
      <section className="card pcard">
        <dl className="kv">{rows.map(([k, v]) => <Fragment key={k}><dt>{k}</dt><dd>{v || '\u2014'}</dd></Fragment>)}</dl>
        <p className="muted-note">To change these details, write to info@openinkhub.io. Online editing comes in the next release.</p>
      </section>
      <PasswordCard />
    </>
  );
}
