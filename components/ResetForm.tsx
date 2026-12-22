'use client';
import Link from 'next/link';
import { useState } from 'react';
import { PasswordField } from './PasswordField';
import { missingRules } from '@/lib/password-rules';

// Set a new password from the emailed link.
export function ResetForm({ token }: { token: string }) {
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const miss = missingRules(pw);
    if (miss.length) { setError('Your password still needs: ' + miss.join('; ').toLowerCase() + '.'); return; }
    if (pw !== pw2) { setError('The two passwords are not the same.'); return; }
    setBusy(true); setError('');
    try {
      const r = await fetch('/api/reset-password', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token, password: pw }) });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.ok) { setDone(true); return; }
      setError(j.message || 'Something went wrong. Please try again.');
    } catch { setError('We could not reach the server. Please try again.'); }
    setBusy(false);
  }

  if (done) return (<><h1 className="auth-title">Password changed</h1><p className="auth-lead">You can now log in with your new password.</p><p><Link className="btn btn-primary" href="/login">Go to log in</Link></p></>);
  return (
    <>
      <h1 className="auth-title">Choose a new password</h1>
      <p className="auth-lead">This link works once.</p>
      {error && <p className="form-error" role="alert">{error}</p>}
      <form onSubmit={submit} className="form" noValidate>
        <PasswordField id="np" name="password" label="New password" value={pw} onChange={setPw} />
        <PasswordField id="np2" name="password2" label="Repeat new password" value={pw2} onChange={setPw2} rules={false} />
        <button className="btn btn-primary" type="submit" disabled={busy}>{busy ? 'Saving\u2026' : 'Save new password'}</button>
      </form>
    </>
  );
}
