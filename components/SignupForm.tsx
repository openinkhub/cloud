'use client';
import { useState } from 'react';

export function SignupForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    setState('sending');
    const f = new FormData(e.currentTarget);
    const body = Object.fromEntries(['companyName', 'contactName', 'email', 'phone', 'website', 'message', 'hp'].map((k) => [k, String(f.get(k) || '')]));
    try {
      const res = await fetch('/api/signup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const j = await res.json().catch(() => ({}));
      if (res.ok && j.ok) { setState('sent'); return; }
      setError(j.message || 'Something went wrong. Please try again.');
    } catch {
      setError('We could not reach the server. Please try again.');
    }
    setState('idle');
  }

  if (state === 'sent') {
    return (
      <div role="status">
        <h2 style={{ fontSize: '1.4rem' }}>Thank you, your request is in</h2>
        <p>We will review it and write to you at the email you gave. Once approved, you will get your login and the 3-day onboarding starts.</p>
      </div>
    );
  }
  return (
    <>
    <p>Tell us about your business. We review each request and then send your login and start the 3-day onboarding.</p>
    <form className="form" onSubmit={onSubmit} noValidate>
      {error && <p className="form-error" role="alert">{error}</p>}
      <label htmlFor="companyName">Business name *</label>
      <input id="companyName" name="companyName" required maxLength={120} autoComplete="organization" />
      <label htmlFor="contactName">Your name *</label>
      <input id="contactName" name="contactName" required maxLength={100} autoComplete="name" />
      <label htmlFor="email">Email *</label>
      <input id="email" name="email" type="email" required maxLength={160} autoComplete="email" />
      <label htmlFor="phone">Phone with country code</label>
      <input id="phone" name="phone" type="tel" maxLength={30} autoComplete="tel" placeholder="+91 98765 43210" />
      <label htmlFor="website">Website</label>
      <input id="website" name="website" maxLength={200} autoComplete="url" placeholder="yourbusiness.com" />
      <label htmlFor="message">Anything we should know?</label>
      <textarea id="message" name="message" rows={3} maxLength={500} />
      <div className="hp" aria-hidden="true"><label htmlFor="hp">Leave this empty</label><input id="hp" name="hp" tabIndex={-1} autoComplete="off" /></div>
      <button className="btn btn-primary" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending\u2026' : 'Request my account'}</button>
      <p className="muted-note">By signing up you agree to our <a href="/terms-and-conditions">Terms</a> and <a href="/privacy-policy">Privacy Policy</a>.</p>
    </form>
    </>
  );
}
