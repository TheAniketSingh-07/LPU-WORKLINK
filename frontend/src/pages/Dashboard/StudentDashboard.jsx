import { useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useApply, useJobs, useMyApplications, useStats } from '../../hooks/useData';
import { EmptyState, QueryBoundary, StatGrid } from '../../components/ui';
import JobCard from '../../components/shared/JobCard';
import { greeting } from '../../utils/format';

export default function StudentDashboard({ user }) {
  const stats = useStats();
  const jobs = useJobs({});
  const applications = useMyApplications();
  const apply = useApply();
  const appliedIds = useMemo(() => new Set((applications.data || []).map((a) => a.jobId?._id)), [applications.data]);
  const recommended = useMemo(() => (jobs.data || []).filter((j) => !appliedIds.has(j._id)).slice(0, 3), [jobs.data, appliedIds]);
  const onApply = useCallback((job) => apply.mutate(job._id), [apply.mutate]);

  return (
    <>
      <div className="mb-6 pt-2">
        <p className="text-sm text-muted">{greeting()},</p>
        <h1 className="text-3xl font-bold tracking-tight">{user.name} <span aria-hidden>👋</span></h1>
        <p className="text-sm text-muted">{[user.course, user.semester && `${user.semester} Semester`].filter(Boolean).join(' | ')}</p>
      </div>
      <QueryBoundary query={stats} rows={1}>{(s) => <StatGrid items={s} tones={['brand', 'ok']} />}</QueryBoundary>
      <div className="mb-3 mt-8 flex items-center justify-between"><h2 className="text-lg font-bold">Recommended Campus Jobs</h2><Link to="/jobs" className="text-sm font-semibold text-brand hover:underline">View All →</Link></div>
      <QueryBoundary query={jobs}>
        {() => recommended.length
          ? recommended.map((j) => <JobCard key={j._id} job={j} applied={false} onApply={onApply} busy={apply.isPending && apply.variables === j._id} />)
          : <EmptyState text="No new jobs right now. New openings appear here the moment a department posts them." />}
      </QueryBoundary>
    </>
  );
}
