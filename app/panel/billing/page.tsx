import type { Metadata } from 'next';
import { engine } from '@/lib/engine';
import { fmtDate } from '@/lib/layers';
import { requireCustomer } from '@/lib/session';

export const metadata: Metadata = { title: 'Billing' };

type Invoice = { monthCode: string | null; cycleStart: string | null; cycleEnd: string | null; invoiceDate: string | null; invoiceNo: string | null; amount: number | string | null; currency: string | null; status: string | null; amountPaid?: number | null; balance?: number | null; paidDate: string | null; fileUrl: string | null; fileName: string | null };

const STATUS: Record<string, string> = { paid: 'Paid', partial: 'Partially paid', unpaid: 'Unpaid' };
const PLAN: Record<string, string> = { business_profile: 'Business Profile Link', guest_post: 'Guest Post', backlinks_500: '500 Backlinks', backlinks_1000: '1000 Backlinks' };

export default async function Page() {
  const { me } = await requireCustomer();
  let invoices: Invoice[] = [];
  let error = '';
  if (me.wpUserId) {
    const r = await engine<{ invoices: Invoice[] }>(`/api/v1/wp-sync/customers/${encodeURIComponent(me.wpUserId)}/invoices`, { apiKey: true });
    if (r.ok) invoices = r.data.invoices || []; else error = r.message;
  }
  return (
    <>
      <h1 className="ptitle">Billing</h1>
      <section className="card pcard">
        <h2>Your plan</h2>
        <dl className="kv">
          <dt>Service</dt><dd>{me.servicePlanLabel ? `${me.servicePlanLabel}${me.servicePrice != null ? ` \u00b7 \u20b9${me.servicePrice.toLocaleString('en-IN')}` : ''}` : me.backlinkPlan ? PLAN[me.backlinkPlan] + (me.backlinkPlan === 'guest_post' && me.guestPostLayer ? ` (Layer ${me.guestPostLayer})` : '') : 'Not chosen yet'}</dd>
          <dt>Account created</dt><dd>{fmtDate(me.actDate) || '\u2014'}</dd>
        </dl>
      </section>
      <section className="card pcard">
        <h2>Invoices</h2>
        {error && <p className="form-error" role="alert">Invoices could not be loaded right now. {error}</p>}
        {!error && !invoices.length && <p>No invoices yet.</p>}
        {invoices.length > 0 && (
          <div className="layer-html"><table>
            <thead><tr><th>Invoice</th><th>Date</th><th>Cycle</th><th>Amount</th><th>Paid / balance</th><th>Status</th><th>File</th></tr></thead>
            <tbody>{invoices.map((i, k) => (
              <tr key={`${i.invoiceNo}-${k}`}>
                <td>{i.invoiceNo || '\u2014'}{i.monthCode ? <><br /><small>{i.monthCode}</small></> : null}</td>
                <td>{fmtDate(i.invoiceDate)}</td>
                <td>{fmtDate(i.cycleStart)}{i.cycleEnd ? ` \u2013 ${fmtDate(i.cycleEnd)}` : ''}</td>
                <td>{i.amount != null ? `${i.currency || ''} ${i.amount}`.trim() : '\u2014'}</td>
                <td>{i.amountPaid != null ? `${i.currency || ''} ${i.amountPaid}`.trim() : '\u2014'}{i.balance ? <><br /><small>Balance {`${i.currency || ''} ${i.balance}`.trim()}</small></> : null}</td>
                <td>{(i.status && STATUS[i.status]) || i.status || '\u2014'}{i.paidDate ? <><br /><small>Paid {fmtDate(i.paidDate)}</small></> : null}</td>
                <td>{i.fileUrl ? <a href={i.fileUrl} target="_blank" rel="noopener noreferrer">{i.fileName || 'Download'}</a> : '\u2014'}</td>
              </tr>))}</tbody>
          </table></div>
        )}
      </section>
    </>
  );
}
