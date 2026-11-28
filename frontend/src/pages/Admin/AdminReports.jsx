import { useAdminReports, useStats } from '../../hooks/useData';
import { Card, PageHeader, QueryBoundary, StatGrid } from '../../components/ui';

const Breakdown = ({ title, data }) => (
  <Card>
    <h3 className="mb-2 font-bold">{title}</h3>
    {Object.entries(data || {}).length ? Object.entries(data).map(([k, v]) => <div key={k} className="flex justify-between border-b border-line/60 py-2 text-sm last:border-0"><span className="capitalize text-muted">{k.replace('_', ' ')}</span><b>{v}</b></div>) : <p className="text-sm text-muted">No data yet.</p>}
  </Card>
);

export default function AdminReports() {
  const stats = useStats();
  const reports = useAdminReports();
  return (
    <>
      <PageHeader title="Reports" subtitle="Platform activity at a glance." />
      <QueryBoundary query={stats} rows={1}>{(s) => <StatGrid items={s.slice(0, 4)} tones={['brand', 'brand', 'brand', 'brand']} />}</QueryBoundary>
      <h2 className="mb-3 mt-8 text-lg font-bold">Breakdown</h2>
      <QueryBoundary query={reports}>
        {(r) => (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Breakdown title="Applications by status" data={r.applications} /><Breakdown title="Timesheets by status" data={r.timesheets} />
            <Breakdown title="Users by role" data={r.users} /><Breakdown title="Jobs by status" data={r.jobs} />
          </div>
        )}
      </QueryBoundary>
    </>
  );
}
