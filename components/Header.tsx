import Link from 'next/link';
import { Logo } from './Logo';

export function Header() {
  return (
    <header className="site-header">
      <div className="wrap bar">
        <Link href="/" aria-label="Openink Hub home"><Logo /></Link>
        <nav className="nav" aria-label="Main">
          <a className="link" href="#what">What it does</a>
          <a className="link" href="#how">How it works</a>
          <a className="link" href="#backlinks">Backlinks</a>
          <a className="link" href="#faq">FAQ</a>
          <Link className="btn btn-ghost btn-sm" href="/login">Log in</Link>
          <Link className="btn btn-primary btn-sm" href="/signup">Sign up</Link>
        </nav>
      </div>
    </header>
  );
}
