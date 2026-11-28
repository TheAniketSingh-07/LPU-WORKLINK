import { CheckCheck } from 'lucide-react';
import { commonApi } from '../../services/endpoints';
import { useAction, useNotifications } from '../../hooks/useData';
import { Button, EmptyState, PageHeader, QueryBoundary } from '../../components/ui';
import { fmtDateTime } from '../../utils/format';

export default function Notifications() {
  const notifications = useNotifications();
  const markAll = useAction(commonApi.markAllRead, { success: 'All marked as read' });
  return (
    <>
      <PageHeader title="Notifications" subtitle="Updates about applications, timesheets and your account.">
        <Button variant="outline" onClick={() => markAll.mutate()}><CheckCheck size={16} />Mark all as read</Button>
      </PageHeader>
      <QueryBoundary query={notifications}>
        {(list) => list.length ? list.map((n) => (
          <div key={n._id} className="mb-3 flex gap-3 rounded-2xl border border-line bg-surface p-4 shadow-card">
            <span className={`mt-1.5 size-2.5 shrink-0 rounded-full ${n.read ? 'bg-transparent' : 'bg-brand'}`} />
            <div><b>{n.title}</b><p className="text-sm">{n.message}</p><small className="text-muted">{fmtDateTime(n.createdAt)}</small></div>
          </div>
        )) : <EmptyState text="You're all caught up." />}
      </QueryBoundary>
    </>
  );
}
