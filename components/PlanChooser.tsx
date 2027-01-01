'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export type PlanItem = { id: string; label: string; price: number; group: 'backlinks' | 'seo' | 'gmb'; onboarding: boolean; blurb: string };
const GROUPS: { id: PlanItem['group']; title: string }[] = [
  { id: 'seo', title: 'SEO plans' },
  { id: 'backlinks', title: 'Backlinks' },
  { id: 'gmb', title: 'Google Business Profile' },
];
const inr = (n: number) => '\u20B9' + n.toLocaleString('en-IN');

export function PlanChooser({ plans }: { plans: PlanItem[] }) {
  const router = useRouter();
  const [picks, setPicks] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const chosen = picks.map((id) => plans.find((p) => p.id === id)).filter((p): p is PlanItem => !!p);
  const total = chosen.reduce((s, p) => s + p.price, 0);
  // One SEO plan and one Backlinks 250 / 500 / 750 / 1000 plan at most; everything else can be combined.
  const family = (id: string) => (id.startsWith('seo_') ? 'seo' : /^backlinks_(250|500|750|1000)$/.test(id) ? 'backlinks' : id);
  function toggle(id: string) {
    setPicks((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur.filter((x) => family(x) !== family(id) || family(id) === id), id]));
  }

  async function save() {
    if (!picks.length) return;
    setBusy(true); setError('');
    try {
      const res = await fetch('/api/plan', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ plan: picks[0], plans: picks }) });
      const j = await res.json().catch(() => ({}));
      if (res.ok && j.ok) { router.refresh(); return; }
      if (res.status === 401) { window.location.href = '/login?e=expired'; return; }
      setError((j.message || 'Something went wrong. Please try again.') + ` (code ${res.status})`);
      // The choice may have been saved even if the answer failed: reload so the panel shows the real state.
      if (res.status >= 500 || res.status === 409) router.refresh();
    } catch { setError('We could not reach the server. Please try again.'); router.refresh(); }
    setBusy(false);
  }

  return (
    <div>
      <h1 className="ptitle">Choose your service</h1>
      <p>Pick every service you want to start with. Your panel then shows exactly the layers that belong to them (Layers 1&ndash;3 are included with every service). You can tick more than one; one SEO plan and one Backlinks 250/500/750/1000 plan at most.</p>
      {error && <p className="form-error" role="alert">{error}</p>}
      {GROUPS.map((g) => {
        const items = plans.filter((p) => p.group === g.id);
        if (!items.length) return null;
        return (
          <fieldset key={g.id} className="plan-group">
            <legend>{g.title}</legend>
            <div className="plan-grid">
              {items.map((p) => (
                <label key={p.id} className={`plan-card${picks.includes(p.id) ? ' on' : ''}`}>
                  <input type="checkbox" name="plan" value={p.id} checked={picks.includes(p.id)} onChange={() => toggle(p.id)} />
                  <span className="plan-name">{p.label}</span>
                  <span className="plan-price">{inr(p.price)}</span>
                  <span className="plan-blurb">{p.blurb}</span>
                  {p.onboarding && <span className="plan-tag">Includes onboarding</span>}
                </label>
              ))}
            </div>
          </fieldset>
        );
      })}
      <div className="plan-bar">
        <button className="btn btn-primary" type="button" disabled={!picks.length || busy} onClick={save}>{busy ? 'Saving\u2026' : chosen.length ? `Continue with ${chosen.map((p) => p.label).join(' + ')} (${inr(total)})` : 'Select a service'}</button>
        <span className="muted-note">The choice is saved once. To change it later, write to info@openinkhub.io.</span>
      </div>
    </div>
  );
}
