import { Inbox } from 'lucide-react';

export default function EmptyState({ text, action }) {
  return (
    <div className="rounded-2xl border border-dashed border-line bg-surface p-10 text-center text-muted">
      <Inbox className="mx-auto mb-2" size={30} />
      <p className="text-sm">{text}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
