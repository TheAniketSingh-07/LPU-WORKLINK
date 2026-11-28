import { Link } from 'react-router-dom';
import { useReviewTimesheets, useStats } from '../../hooks/useData';
import { Badge, DataTable, PageHeader, QueryBoundary, StatGrid } from '../../components/ui';
import Person from '../../components/shared/Person';

export default function SupervisorDashboard({ user }) {
  const stats = useStats();
  const sheets = useReviewTimesheets();
  return (
    <>
      <PageHeader title="Supervisor Dashboard" subtitle={`Welcome, ${user.name}`} />
      <QueryBoundary query={stats} rows={1}>{(s) => <StatGrid items={s} tones={['brand', 'ok']} />}</QueryBoundary>
      <div className="mb-3 mt-8 flex items-center justify-between"><h2 className="text-lg font-bold">Waiting for your review</h2><Link to="/approvals" className="text-sm font-semibold text-brand hover:underline">Open approvals →</Link></div>
      <QueryBoundary query={sheets}>
        {(list) => <DataTable columns={['Student', 'Job', 'Hours', 'Status']} empty="All caught up. No pending timesheets."
          rows={list.filter((t) => t.status === 'pending').slice(0, 5).map((t) => [<Person user={t.studentId} />, t.jobId?.title, `${t.totalHours} hrs`, <Badge status={t.status} />])} />}
      </QueryBoundary>
    </>
  );
}
