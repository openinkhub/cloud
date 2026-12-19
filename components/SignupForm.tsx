'use client';
import { useEffect, useState } from 'react';

export function SignupForm() {
  const [state, setState] = useState<'idle' | 'sending'>('idle');
  const [error, setError] = useState('');
  const [exists, setExists] = useState(false);
  const [show, setShow] = useState(false);

  // Gets the signed sign-up cookie as soon as the page opens (the server refuses sign-ups without it).
  useEffect(() => { fetch('/api/signup/token', { cache: 'no-store' }).catch(() => {}); }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(''); setExists(false);
    setState('sending');
    const f = new FormData(e.currentTarget);
    const body = Object.fromEntries(['email', 'password', 'phone', 'website', 'hp'].map((k) => [k, String(f.get(k) || '')]));
    try {
      const res = await fetch('/api/signup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const j = await res.json().catch(() => ({}));
      if (res.ok && j.ok) { window.location.href = j.loggedIn ? '/panel' : '/login'; return; }
      if (/reload the page/i.test(j.message || '')) fetch('/api/signup/token', { cache: 'no-store' }).catch(() => {});
      setError(j.message || 'Something went wrong. Please try again.');
      setExists(!!j.exists);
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
        <div className="fld"><label htmlFor="password">Password * <small>(at least 8 characters)</small></label>
        <div className="pw"><input id="password" name="password" type={show ? 'text' : 'password'} required minLength={8} maxLength={72} autoComplete="new-password" /><button type="button" className="pw-toggle" onClick={() => setShow(!show)} aria-pressed={show}>{show ? 'Hide' : 'Show'}</button></div></div>
        <div className="fld"><label htmlFor="phone">Mobile / WhatsApp *</label>
        <input id="phone" name="phone" type="tel" required maxLength={30} autoComplete="tel" placeholder="+91 98765 43210" /></div>
        <div className="fld"><label htmlFor="website">Website *</label>
        <input id="website" name="website" required maxLength={200} autoComplete="url" placeholder="yourbusiness.com" /></div>
        <div className="hp" aria-hidden="true"><label htmlFor="hp">Leave this empty</label><input id="hp" name="hp" tabIndex={-1} autoComplete="off" /></div>
        <button className="btn btn-primary" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Creating\u2026' : 'Create my account'}</button>
        <p className="muted-note">By signing up you agree to our <a href="/terms-and-conditions">Terms</a> and <a href="/privacy-policy">Privacy Policy</a>.</p>
      </form>
    </>
  );
}
