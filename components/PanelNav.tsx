'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

// layersLabel follows the service the customer chose (null = the service has no Layers, so no entry).
export function PanelNav({ layersLabel }: { layersLabel: string | null }) {
  const path = usePathname();
  const items = [
    { href: '/panel', label: 'Dashboard', exact: true },
    ...(layersLabel ? [{ href: '/panel/layers', label: layersLabel }] : []),
    { href: '/panel/billing', label: 'Billing' },
    { href: '/panel/account', label: 'Account & profile' },
  ];
  return (
    <nav className="pnav" aria-label="Panel">
      {items.map((i) => {
        const on = 'exact' in i && i.exact ? path === i.href : path.startsWith(i.href);
        return <Link key={i.href} href={i.href} className={on ? 'on' : ''} aria-current={on ? 'page' : undefined}>{i.label}</Link>;
      })}
    </nav>
  );
}
