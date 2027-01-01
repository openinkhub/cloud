export type LayerRow = {
  layer: number; name: string; section: string; sectionLabel: string; subsection: string; dayLabel: string;
  scheduledDate: string | null; applicable: boolean; status: string; completedAt: string | null; built: boolean;
};
export type LayerList = { months: { code: string; index: number; start: string | null; end: string | null }[]; month: string | null; layers: LayerRow[]; locked?: { note: string; billing: { invoiceNo: string; amount: number; amountPaid: number; balance: number; status: string } | null } | null };

// How Layers 1-55 are laid out on the page (the same order the Engine runs them). The Engine sends only the Layers of the services the customer holds.
export const GROUPS: { id: string; title: string; note: string; from: number; to: number }[] = [
  { id: 'profile', title: 'Profile', note: 'Login, onboarding and business profile (Day 1\u20133)', from: 1, to: 3 },
  { id: 'research', title: 'Research & Publish', note: 'AI search research, keyword selection, content mapping and publishing (Layers 4\u201325)', from: 4, to: 25 },
  { id: 'technical', title: 'Technical SEO', note: 'Website audit, analytics and AI-crawler checks (Layers 26\u201329)', from: 26, to: 29 },
  { id: 'offpage', title: 'Off Page SEO \u00b7 Backlinks', note: 'Only the backlink services of your account are shown (Layers 30\u201355)', from: 30, to: 55 },
];

// The Off Page group names the backlink services the account holds (a customer can hold several: their Layers all show).
export function offPageGroup(g: (typeof GROUPS)[number], me: { servicesLabel?: string | null; services?: string[] }) {
  const names = (me.services || []).filter((id) => !id.startsWith('seo_') && id !== 'gmb');
  return names.length ? { ...g, note: 'Layers of your backlink services (Layers 30\u201355).' } : g;
}

export const STATUS: Record<string, { label: string; cls: string }> = {
  done: { label: 'Done', cls: 'st-done' },
  in_progress: { label: 'In progress', cls: 'st-progress' },
  pending: { label: 'Scheduled', cls: 'st-pending' },
  not_applicable: { label: 'Not applicable', cls: 'st-na' },
};

export function fmtDate(d: string | null | undefined) {
  if (!d) return '';
  const t = new Date(d.length <= 10 ? d + 'T00:00:00' : d);
  return isNaN(t.getTime()) ? d : t.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

// One heading for a layer everywhere: "Layer 7 \u00b7 Day 7 \u00b7 08 Sep 2026 \u00b7 Google People Also Ask".
export function layerHeading(l: { layer: number; dayLabel: string; scheduledDate: string | null; name: string }) {
  return ['Layer ' + l.layer, l.dayLabel, fmtDate(l.scheduledDate), l.name].filter(Boolean).join(' \u00b7 ');
}

// One Layers section for every customer: Layers 1-3 are common to all, the rest are the Layers of the services he holds (possibly several).
// nav = sidebar text, title = page heading, none/single kept for the layout (always false now).
export type LayersScope = { nav: string; title: string; single: boolean; none: boolean };
export function layersScope(me: { servicePlanLabel?: string | null }): LayersScope {
  return { nav: 'Layers', title: me.servicePlanLabel ? 'Layers \u00b7 ' + me.servicePlanLabel : 'Layers', single: false, none: false };
}
