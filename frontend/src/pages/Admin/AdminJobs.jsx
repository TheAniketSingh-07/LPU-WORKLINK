import { jobsApi } from '../../services/endpoints';
import { useAction, useMyJobs } from '../../hooks/useData';
import { Badge, Button, DataTable, PageHeader, QueryBoundary } from '../../components/ui';

export default function AdminJobs() {
  const jobs = useMyJobs(); // for an admin the API returns every job
  const toggle = useAction(jobsApi.update, { success: 'Job updated' });
  return (
    <>
      <PageHeader title="Jobs" subtitle="Monitor and moderate all job postings." />
      <QueryBoundary query={jobs}>
        {(list) => <DataTable columns={['Title', 'Department', 'Pay', 'Vacancies', 'Status', '']}
          rows={list.map((j) => [<b>{j.title}</b>, j.department?.name, `₹${j.hourlyRate}/hr`, j.vacancies, <Badge status={j.status} />,
            <Button size="sm" variant="outline" onClick={() => toggle.mutate({ id: j._id, status: j.status === 'open' ? 'closed' : 'open' })}>{j.status === 'open' ? 'Close' : 'Reopen'}</Button>])} />}
      </QueryBoundary>
    </>
  );
}
