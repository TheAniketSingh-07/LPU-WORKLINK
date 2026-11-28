import { cn } from '../../utils/cn';

// Filter tabs: <Chips value={v} onChange={set} items={[['','All'],['open','Open']]} />
export default function Chips({ value, onChange, items }) {
  return (
    <div className="mb-4 flex flex-wrap gap-2">
      {items.map(([k, label]) => (
        <button key={k} onClick={() => onChange(k)} className={cn('rounded-lg border px-4 py-1.5 text-[13px] font-medium transition', value === k ? 'border-brand bg-brand text-white' : 'border-line bg-surface hover:border-brand hover:text-brand')}>
          {label}
        </button>
      ))}
    </div>
  );
}
