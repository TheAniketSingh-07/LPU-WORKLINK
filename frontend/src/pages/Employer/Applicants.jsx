import { useMemo, useState } from 'react';
import { applicationsApi } from '../../services/endpoints';
import { useAction, useReceivedApplications } from '../../hooks/useData';
import { Badge, Button, Chips, DataTable, PageHeader, QueryBoundary } from '../../components/ui';
import Person from '../../components/shared/Person';
import ApplicantModal from './ApplicantModal';
import { fmtDate } from '../../utils/format';

export default function Applicants() {
  const received = useReceivedApplications();
  const [filter, setFilter] = useState('');
  const [view, setView] = useState(null);
  const shortlist = useAction(applicationsApi.setStatus, { success: 'Shortlisted' });
  const rows = useMemo(() => (received.data || []).filter((a) => !filter || a.status === filter), [received.data, filter]);
  return (
    <>
      <PageHeader title="Applications" subtitle="Review, shortlist and select students." />
      <Chips value={filter} onChange={setFilter} items={[['', 'All'], ['applied', 'Applied'], ['under_review', 'Under Review'], ['shortlisted', 'Shortlisted'], ['selected', 'Selected'], ['rejected', 'Rejected']]} />
      <QueryBoundary query={received}>
        {() => (
          <DataTable columns={['Student', 'Job Applied', 'Applied On', 'Status', 'Action']} empty="No applications yet. They appear here in real time."
            rows={rows.map((a) => [<Person user={a.studentId} sub={a.studentId?.universityId} />, a.jobId?.title, fmtDate(a.appliedAt), <Badge status={a.status} />,
              <div className="flex gap-2"><Button size="sm" variant="outline" onClick={() => setView(a)}>View</Button><Button size="sm" onClick={() => shortlist.mutate({ id: a._id, status: 'shortlisted' })}>Shortlist</Button></div>])} />
        )}
      </QueryBoundary>
      {view && <ApplicantModal application={view} onClose={() => setView(null)} />}
    </>
  );
}
