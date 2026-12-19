import { STATUS } from '@/lib/layers';

export function StatusChip({ status }: { status: string }) {
  const s = STATUS[status] || { label: status, cls: 'st-pending' };
  return <span className={`chip ${s.cls}`}>{s.label}</span>;
}
