'use client';
import { useState } from 'react';
import { RULES } from '@/lib/password-rules';

// Password box with Show/Hide and the live rules checklist (same look as sign-up).
export function PasswordField({ id, name, label, value, onChange, autoComplete = 'new-password', rules = true }: {
  id: string; name: string; label: string; value: string; onChange: (v: string) => void; autoComplete?: string; rules?: boolean;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="fld">
      <label htmlFor={id}>{label}</label>
      <div className="pw"><input id={id} name={name} type={show ? 'text' : 'password'} required maxLength={72} autoComplete={autoComplete} aria-describedby={rules ? `${id}-rules` : undefined} value={value} onChange={(e) => onChange(e.target.value)} />
        <button type="button" className="pw-toggle" onClick={() => setShow((s) => !s)} aria-pressed={show}>{show ? 'Hide' : 'Show'}</button></div>
      {rules && <ul className="pw-rules" id={`${id}-rules`} aria-label="Password rules">{RULES.map(([l, ok]) => { const done = ok(value); return <li key={l} className={done ? 'ok' : ''}><span aria-hidden="true">{done ? '\u2713' : '\u25CB'}</span> {l}{done ? <span className="sr-only"> (done)</span> : null}</li>; })}</ul>}
    </div>
  );
}
