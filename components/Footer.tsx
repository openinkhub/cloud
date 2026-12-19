import Link from 'next/link';
import { EMAIL, PARENT_SITE, PHONE_DISPLAY, PHONE_TEL } from '@/lib/site';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap cols">
        <div>
          <Logo />
          <p style={{ marginTop: 10 }}>AI SEO, AEO and GEO for growing businesses.</p>
        </div>
        <address style={{ fontStyle: 'normal' }}>
          <p>Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          <p>Phone: <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a></p>
          <p>Website: <a href={PARENT_SITE}>openinkhub.io</a></p>
        </address>
        <nav aria-label="Footer">
          <p><Link href="/signup">Sign up</Link></p>
          <p><Link href="/login">Log in</Link></p>
        </nav>
      </div>
      <div className="wrap"><p style={{ marginTop: 20 }}>&copy; {new Date().getFullYear()} Openink Hub. All rights reserved.</p></div>
    </footer>
  );
}
