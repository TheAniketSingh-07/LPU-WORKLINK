import { applicationsApi } from '../../services/endpoints';
import { useAction, useMyApplications } from '../../hooks/useData';
import { Badge, Button, DataTable, PageHeader, QueryBoundary } from '../../components/ui';
import { fmtDate } from '../../utils/format';

export default function MyApplications() {
  const applications = useMyApplications();
  const withdraw = useAction(applicationsApi.withdraw, { success: 'Application withdrawn' });
  return (
    <>
      <PageHeader title="My Applications" subtitle="Track the status of your job applications." />
      <QueryBoundary query={applications}>
        {(list) => (
          <DataTable columns={['Job Title', 'Department', 'Applied On', 'Status', '']} empty="You haven't applied yet. Browse jobs to get started."
            rows={list.map((a) => [<b>{a.jobId?.title}</b>, a.jobId?.department?.name, fmtDate(a.appliedAt), <Badge status={a.status} />,
              ['applied', 'under_review'].includes(a.status) ? <Button size="sm" variant="danger" onClick={() => confirm('Withdraw this application?') && withdraw.mutate(a._id)}>Withdraw</Button> : ''])} />
        )}
      </QueryBoundary>
    </>
  );
}
