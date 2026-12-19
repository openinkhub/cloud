import Link from 'next/link';
import { EMAIL, PHONE_DISPLAY, PHONE_TEL } from '@/lib/site';

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="#D93A3A" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.58 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.58 3.6a1 1 0 0 1-.25 1L6.6 10.8Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="#2F6FD6" strokeWidth="2" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot-row">
          <div className="foot-contact">
            <strong className="foot-brand">Openink Hub</strong>
            <span className="foot-sep" aria-hidden="true" />
            <a className="foot-item" href={`tel:${PHONE_TEL}`}><PhoneIcon />{PHONE_DISPLAY}</a>
            <span className="foot-sep" aria-hidden="true" />
            <a className="foot-item" href={`mailto:${EMAIL}`}><MailIcon />{EMAIL}</a>
          </div>
          <nav className="foot-links" aria-label="Legal">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
            <Link href="/refund-and-cancellation">Refund &amp; Cancellation</Link>
          </nav>
        </div>
        <p className="foot-copy">&copy; {new Date().getFullYear()} Openink Hub. All rights reserved.</p>
      </div>
    </footer>
  );
}
