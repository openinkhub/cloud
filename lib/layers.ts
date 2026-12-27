export type LayerRow = {
  layer: number; name: string; section: string; sectionLabel: string; subsection: string; dayLabel: string;
  scheduledDate: string | null; applicable: boolean; status: string; completedAt: string | null; built: boolean;
};
export type LayerList = { months: { code: string; index: number; start: string | null; end: string | null }[]; month: string | null; layers: LayerRow[]; locked?: { note: string; billing: { invoiceNo: string; amount: number; amountPaid: number; balance: number; status: string } | null } | null };

// How Layers 1-59 are laid out on the page (the same order the Engine runs them).
export const GROUPS: { id: string; title: string; note: string; from: number; to: number }[] = [
  { id: 'profile', title: 'Profile', note: 'Login, onboarding and business profile (Day 1\u20133)', from: 1, to: 3 },
  { id: 'research', title: 'Research & Publish', note: 'AI search research, keyword selection, content mapping and publishing (Layers 4\u201325)', from: 4, to: 25 },
  { id: 'technical', title: 'Technical SEO', note: 'Website audit, analytics and AI-crawler checks (Layers 26\u201329)', from: 26, to: 29 },
  { id: 'offpage', title: 'Off Page SEO \u00b7 Backlinks', note: 'Only the backlink plan chosen for your account is shown (Layers 30\u201359)', from: 30, to: 59 },
];

// The Off Page group names only what the account has: a Guest Post customer sees their one Guest Post Layer, a Backlinks 500 / 1000 customer sees the Layers 35\u201359 of their plan.
export function offPageGroup(g: (typeof GROUPS)[number], plan: string | null | undefined, guestLayer: number | null | undefined) {
  if (plan === 'guest_post' && guestLayer) return { ...g, title: 'Guest Post', note: `Your Guest Post Layer (Layer ${guestLayer}).`, from: guestLayer, to: guestLayer };
  if (plan === 'backlinks_500') return { ...g, title: 'Backlinks 500', note: 'Layers 35\u201347 (Day 6\u201318). One Layer per day.', from: 35, to: 47 };
  if (plan === 'backlinks_1000') return { ...g, title: 'Backlinks 1000', note: 'Layers 35\u201359 (Day 6\u201330). One Layer per day.', from: 35, to: 59 };
  if (plan === 'business_profile') return { ...g, title: 'Business Profile Link', note: 'Layer 30', from: 30, to: 30 };
  return g;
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
