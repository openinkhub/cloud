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
  const [pick, setPick] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const chosen = plans.find((p) => p.id === pick);

  async function save() {
    if (!pick) return;
    setBusy(true); setError('');
    try {
      const res = await fetch('/api/plan', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ plan: pick }) });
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
      <p>Pick the service you want to start with. Your panel then shows exactly the layers that belong to it.</p>
      {error && <p className="form-error" role="alert">{error}</p>}
      {GROUPS.map((g) => {
        const items = plans.filter((p) => p.group === g.id);
        if (!items.length) return null;
        return (
          <fieldset key={g.id} className="plan-group">
            <legend>{g.title}</legend>
            <div className="plan-grid">
              {items.map((p) => (
                <label key={p.id} className={`plan-card${pick === p.id ? ' on' : ''}`}>
                  <input type="radio" name="plan" value={p.id} checked={pick === p.id} onChange={() => setPick(p.id)} />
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
        <button className="btn btn-primary" type="button" disabled={!pick || busy} onClick={save}>{busy ? 'Saving\u2026' : chosen ? `Continue with ${chosen.label}` : 'Select a service'}</button>
        <span className="muted-note">The choice is saved once. To change it later, write to info@openinkhub.io.</span>
      </div>
    </div>
  );
}
