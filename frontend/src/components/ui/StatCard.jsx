import { cn } from '../../utils/cn';

const TONES = {
  brand: ['border-brand/20 bg-brand-soft', 'text-brand'],
  ok: ['border-ok/20 bg-ok-soft', 'text-ok'],
  plain: ['border-line bg-surface', 'text-muted'],
};
export function StatCard({ label, value, tone = 'plain' }) {
  const [box, text] = TONES[tone];
  return (
    <div className={cn('rounded-2xl border p-5 shadow-card transition duration-200 hover:-translate-y-0.5', box)}>
      <div className="text-3xl font-bold tracking-tight">{value}</div>
      <div className={cn('mt-1 text-sm font-medium', text)}>{label}</div>
    </div>
  );
}
// Renders the {label,value} list returned by GET /stats
export function StatGrid({ items, tones = [] }) {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {items.map((s, i) => <StatCard key={s.label} label={s.label} value={s.value} tone={tones[i] || 'plain'} />)}
    </div>
  );
}
