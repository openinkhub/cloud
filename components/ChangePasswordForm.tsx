'use client';
import { useState } from 'react';
import { PasswordField } from './PasswordField';
import { missingRules } from '@/lib/password-rules';

// Account page: change the password while signed in.
export function ChangePasswordForm() {
  const [cur, setCur] = useState('');
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [error, setError] = useState('');
  const [ok, setOk] = useState(false);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setOk(false);
    const miss = missingRules(pw);
    if (miss.length) { setError('Your new password still needs: ' + miss.join('; ').toLowerCase() + '.'); return; }
    if (pw !== pw2) { setError('The two new passwords are not the same.'); return; }
    setBusy(true); setError('');
    try {
      const r = await fetch('/api/change-password', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ current: cur, next: pw }) });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.ok) { setOk(true); setCur(''); setPw(''); setPw2(''); setBusy(false); return; }
      if (r.status === 401) { window.location.href = '/login?e=expired'; return; }
      setError(j.message || 'Something went wrong. Please try again.');
    } catch { setError('We could not reach the server. Please try again.'); }
    setBusy(false);
  }

  return (
    <form onSubmit={submit} className="form form-narrow" noValidate>
      {error && <p className="form-error" role="alert">{error}</p>}
      {ok && <p className="form-ok" role="status">Your password was changed. Other devices are logged out.</p>}
      <PasswordField id="cp0" name="current" label="Current password" value={cur} onChange={setCur} autoComplete="current-password" rules={false} />
      <PasswordField id="cp1" name="next" label="New password" value={pw} onChange={setPw} />
      <PasswordField id="cp2" name="next2" label="Repeat new password" value={pw2} onChange={setPw2} rules={false} />
      <button className="btn btn-primary" type="submit" disabled={busy}>{busy ? 'Saving\u2026' : 'Change password'}</button>
    </form>
  );
}
