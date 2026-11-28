import { useNavigate } from 'react-router-dom';
import { jobsApi } from '../../services/endpoints';
import { useAction, useMyJobs } from '../../hooks/useData';
import { Badge, Button, DataTable, PageHeader, QueryBoundary } from '../../components/ui';

export default function ManageJobs() {
  const navigate = useNavigate();
  const jobs = useMyJobs();
  const toggle = useAction(jobsApi.update);
  return (
    <>
      <PageHeader title="Manage Jobs" subtitle="Edit, close or reopen your postings."><Button onClick={() => navigate('/post-job')}>Post a Job</Button></PageHeader>
      <QueryBoundary query={jobs}>
        {(list) => (
          <DataTable columns={['Title', 'Department', 'Pay', 'Hrs/week', 'Vacancies', 'Status', '']} empty="You haven't posted any jobs yet."
            rows={list.map((j) => [<b>{j.title}</b>, j.department?.name, `₹${j.hourlyRate}/hr`, j.weeklyHours, j.vacancies, <Badge status={j.status} />,
              <div className="flex gap-2"><Button size="sm" variant="outline" onClick={() => navigate(`/post-job/${j._id}`)}>Edit</Button>
                <Button size="sm" variant="outline" onClick={() => toggle.mutate({ id: j._id, status: j.status === 'open' ? 'closed' : 'open' })}>{j.status === 'open' ? 'Close' : 'Reopen'}</Button></div>])} />
        )}
      </QueryBoundary>
    </>
  );
}
