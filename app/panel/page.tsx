import Link from 'next/link';
import { StatusChip } from '@/components/StatusChip';
import { fmtDate } from '@/lib/layers';
import { getLayers } from '@/lib/panel-data';
import { requireCustomer } from '@/lib/session';

export default async function Page() {
  const { token, me } = await requireCustomer();
  const r = await getLayers(token);
  const layers = r.ok ? r.data.layers.filter((l) => l.applicable) : [];
  const month = r.ok ? r.data.month : null;
  const done = layers.filter((l) => l.status === 'done').length;
  const pct = layers.length ? Math.round((done / layers.length) * 100) : 0;
  const today = new Date().toISOString().slice(0, 10);
  const next = layers.filter((l) => l.status !== 'done').sort((a, b) => (a.scheduledDate || '9').localeCompare(b.scheduledDate || '9')).filter((l) => !l.scheduledDate || l.scheduledDate >= today).slice(0, 4);
  return (
    <>
      <h1 className="ptitle">Welcome, {me.contactName || me.companyName}</h1>
      <div className="grid g3 pstats">
        <div className="card"><span className="tag">Website</span><p className="big">{me.website ? me.website.replace(/^https?:\/\//, '') : '\u2014'}</p></div>
        <div className="card"><span className="tag">Current month</span><p className="big">{r.ok ? r.data.month || '\u2014' : '\u2014'}</p></div>
        <div className="card"><span className="tag">Layers done</span><p className="big">{done} / {layers.length}</p>
          <div className="bar-track" aria-label={`${pct}% complete`}><div className="bar-fill" style={{ width: `${pct}%` }} /></div></div>
      </div>
      {!r.ok && <p className="form-error" role="alert">Your layers could not be loaded right now. {r.message}</p>}
      {me.actDate && <p className="muted-note">Account created {fmtDate(me.actDate)}.</p>}
      <section className="card pcard">
        <div className="phead"><h2>Coming up</h2></div>
        {next.length ? (
          <ul className="plist">
            {next.map((l) => (
              <li key={l.layer}><span className="lno">L{l.layer}</span><span className="lname"><Link href={`/panel/layers/${l.layer}${month ? `?month=${month}` : ''}`}>{l.name}</Link><small>{l.dayLabel}{l.scheduledDate ? ` \u00b7 ${fmtDate(l.scheduledDate)}` : ''}</small></span><StatusChip status={l.status} /></li>
            ))}
          </ul>
        ) : <p>Nothing scheduled right now.</p>}
      </section>
    </>
  );
}
