'use client';
import { useEffect, useState } from 'react';
import { Turnstile } from './Turnstile';

// The same rules as the Engine (src/portal/password.ts): shown while the customer types.
const RULES: [string, (p: string) => boolean][] = [
  ['At least 10 characters', (p) => p.length >= 10],
  ['One lowercase letter (a-z)', (p) => /[a-z]/.test(p)],
  ['One capital letter (A-Z)', (p) => /[A-Z]/.test(p)],
  ['One number (0-9)', (p) => /\d/.test(p)],
  ['One special character, for example ! @ # $ % & *', (p) => /[^A-Za-z0-9\s]/.test(p)],
];

export function SignupForm({ siteKey = '' }: { siteKey?: string }) {
  const [state, setState] = useState<'idle' | 'sending'>('idle');
  const [error, setError] = useState('');
  const [exists, setExists] = useState(false);
  const [show, setShow] = useState(false);
  const [pw, setPw] = useState('');
  const rules = RULES.map(([label, ok]) => ({ label, ok: ok(pw) }));

  // Gets the signed sign-up cookie as soon as the page opens (the server refuses sign-ups without it).
  useEffect(() => { fetch('/api/signup/token', { cache: 'no-store' }).catch(() => {}); }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(''); setExists(false);
    setState('sending');
    const f = new FormData(e.currentTarget);
    const missing = rules.filter((r) => !r.ok);
    if (missing.length) { setError('Your password still needs: ' + missing.map((r) => r.label.toLowerCase()).join('; ') + '.'); setState('idle'); return; }
    const body: Record<string, string> = Object.fromEntries(['email', 'password', 'phone', 'website', 'hp'].map((k) => [k, String(f.get(k) || '')]));
    body.cfToken = String(f.get('cf-turnstile-response') || '');
    try {
      const res = await fetch('/api/signup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const j = await res.json().catch(() => ({}));
      if (res.ok && j.ok) { window.location.href = j.loggedIn ? '/panel' : '/login'; return; }
      if (/reload the page/i.test(j.message || '')) fetch('/api/signup/token', { cache: 'no-store' }).catch(() => {});
      setError(j.message || 'Something went wrong. Please try again.');
      setExists(!!j.exists);
      (window as any).turnstile?.reset?.(); // a bot-check answer works once
    } catch {
      setError('We could not reach the server. Please try again.');
    }
    setState('idle');
  }

  return (
    <>
      <p className="auth-lead">Four details now; you choose your service right after.</p>
      <form className="form form-2" onSubmit={onSubmit} noValidate>
        {error && <p className="form-error" role="alert">{error}{exists ? <> <a href="/login">Log in</a></> : null}</p>}
        <div className="fld"><label htmlFor="email">Email *</label>
        <input id="email" name="email" type="email" required maxLength={160} autoComplete="email" /></div>
        <div className="fld"><label htmlFor="password">Password *</label>
        <div className="pw"><input id="password" name="password" type={show ? 'text' : 'password'} required minLength={10} maxLength={72} autoComplete="new-password" aria-describedby="pw-rules" value={pw} onChange={(e) => setPw(e.target.value)} /><button type="button" className="pw-toggle" onClick={() => setShow(!show)} aria-pressed={show}>{show ? 'Hide' : 'Show'}</button></div>
        <ul className="pw-rules" id="pw-rules" aria-label="Password rules">{rules.map((r) => <li key={r.label} className={r.ok ? 'ok' : ''}><span aria-hidden="true">{r.ok ? '\u2713' : '\u25CB'}</span> {r.label}{r.ok ? <span className="sr-only"> (done)</span> : null}</li>)}</ul></div>
        <div className="fld"><label htmlFor="phone">Mobile / WhatsApp *</label>
        <input id="phone" name="phone" type="tel" required maxLength={30} autoComplete="tel" placeholder="+91 98765 43210" /></div>
        <div className="fld"><label htmlFor="website">Website *</label>
        <input id="website" name="website" required maxLength={200} autoComplete="url" placeholder="yourbusiness.com" /></div>
        {siteKey ? <div className="fld wide"><Turnstile siteKey={siteKey} /></div> : null}
        <div className="hp" aria-hidden="true"><label htmlFor="hp">Leave this empty</label><input id="hp" name="hp" tabIndex={-1} autoComplete="off" /></div>
        <button className="btn btn-primary" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Creating\u2026' : 'Create my account'}</button>
        <p className="muted-note">By signing up you agree to our <a href="/terms-and-conditions">Terms</a> and <a href="/privacy-policy">Privacy Policy</a>.</p>
      </form>
    </>
  );
}
