export type LayerRow = {
  layer: number; name: string; section: string; sectionLabel: string; subsection: string; dayLabel: string;
  scheduledDate: string | null; applicable: boolean; status: string; completedAt: string | null; built: boolean;
};
export type LayerList = { months: { code: string; index: number; start: string | null; end: string | null }[]; month: string | null; layers: LayerRow[] };

// How Layers 1-59 are laid out on the page (the same order the Engine runs them).
export const GROUPS: { id: string; title: string; note: string; from: number; to: number }[] = [
  { id: 'profile', title: 'Profile', note: 'Login, onboarding and business profile (Day 1\u20133)', from: 1, to: 3 },
  { id: 'research', title: 'Research & Publish', note: 'AI search research, keyword selection, content mapping and publishing (Layers 4\u201325)', from: 4, to: 25 },
  { id: 'technical', title: 'Technical SEO', note: 'Website audit, analytics and AI-crawler checks (Layers 26\u201329)', from: 26, to: 29 },
  { id: 'offpage', title: 'Off Page SEO \u00b7 Backlinks', note: 'Only the backlink plan chosen for your account is shown (Layers 30\u201359)', from: 30, to: 59 },
];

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
