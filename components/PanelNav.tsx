'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const ITEMS = [
  { href: '/panel', label: 'Dashboard', exact: true },
  { href: '/panel/layers', label: 'Layers 1\u201359' },
  { href: '/panel/billing', label: 'Billing' },
  { href: '/panel/account', label: 'Account & profile' },
];

export function PanelNav() {
  const path = usePathname();
  return (
    <nav className="pnav" aria-label="Panel">
      {ITEMS.map((i) => {
        const on = i.exact ? path === i.href : path.startsWith(i.href);
        return <Link key={i.href} href={i.href} className={on ? 'on' : ''} aria-current={on ? 'page' : undefined}>{i.label}</Link>;
      })}
    </nav>
  );
}
