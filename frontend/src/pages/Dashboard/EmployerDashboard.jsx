import { useState } from 'react';
import { Link } from 'react-router-dom';
import { applicationsApi } from '../../services/endpoints';
import { useAction, useReceivedApplications, useStats } from '../../hooks/useData';
import { Button, DataTable, QueryBoundary, PageHeader, StatGrid } from '../../components/ui';
import Person from '../../components/shared/Person';
import ApplicantModal from '../Employer/ApplicantModal';
import { fmtDate } from '../../utils/format';

export default function EmployerDashboard({ user }) {
  const stats = useStats();
  const received = useReceivedApplications();
  const [view, setView] = useState(null);
  const shortlist = useAction(applicationsApi.setStatus, { success: 'Shortlisted' });
  return (
    <>
      <PageHeader title="Department Dashboard" subtitle={user.department?.name || user.name} />
      {user.accountStatus === 'pending' && <div className="mb-5 rounded-xl bg-warn-soft p-4 text-sm text-warn">Your employer account is awaiting administrator approval. You can post jobs once it is authorised.</div>}
      <QueryBoundary query={stats} rows={1}>{(s) => <StatGrid items={s} tones={['brand', 'brand', 'brand', 'brand']} />}</QueryBoundary>
      <div className="mb-3 mt-8 flex items-center justify-between"><h2 className="text-lg font-bold">Recent Applications</h2><Link to="/applicants" className="text-sm font-semibold text-brand hover:underline">View All →</Link></div>
      <QueryBoundary query={received}>
        {(list) => (
          <DataTable columns={['Student', 'Job Applied', 'Applied On', 'Action']} empty="No applications yet. They appear here in real time."
            rows={list.slice(0, 5).map((a) => [<Person user={a.studentId} />, a.jobId?.title, fmtDate(a.appliedAt),
              <div className="flex gap-2"><Button size="sm" variant="outline" onClick={() => setView(a)}>View</Button><Button size="sm" onClick={() => shortlist.mutate({ id: a._id, status: 'shortlisted' })}>Shortlist</Button></div>])} />
        )}
      </QueryBoundary>
      {view && <ApplicantModal application={view} onClose={() => setView(null)} />}
    </>
  );
}
