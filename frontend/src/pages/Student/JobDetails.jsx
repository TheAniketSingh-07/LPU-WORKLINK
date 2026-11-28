import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Banknote, Clock, MapPin, Users } from 'lucide-react';
import { applicationsApi } from '../../services/endpoints';
import { useAction, useApply, useJob, useMyApplications } from '../../hooks/useData';
import { Badge, Button, Card, PageHeader, QueryBoundary } from '../../components/ui';
import DetailRows from '../../components/shared/DetailRows';
import { fmtDate } from '../../utils/format';

const Bullets = ({ text }) => (
  <ul className="mb-6 mt-2 list-disc space-y-1.5 pl-5 text-sm marker:text-brand">
    {String(text || '').split(/\n|(?<=\.)\s+/).filter(Boolean).map((t, i) => <li key={i}>{t}</li>)}
  </ul>
);

export default function JobDetails() {
  const { id } = useParams(); // dynamic route: /jobs/:id
  const job = useJob(id);
  const { data: applications } = useMyApplications();
  const apply = useApply();
  const withdraw = useAction(applicationsApi.withdraw, { success: 'Application withdrawn' });
  const mine = (applications || []).find((a) => a.jobId?._id === id);

  return (
    <>
      <Link to="/jobs" className="mb-2 inline-flex items-center gap-1 pt-2 text-sm text-muted hover:text-brand"><ArrowLeft size={16} />Back to jobs</Link>
      <PageHeader title="Job Details" />
      <QueryBoundary query={job}>
        {(j) => (
          <div className="grid items-start gap-5 lg:grid-cols-[1fr_300px]">
            <Card className="p-6">
              <div className="flex justify-between gap-3">
                <div><h2 className="text-xl font-bold">{j.title}</h2><p className="text-sm text-muted">{j.department?.name} • {j.type}</p></div>
                <Badge status={j.status} />
              </div>
              <div className="my-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[[Banknote, `₹${j.hourlyRate}/hr`, 'Pay Rate'], [Clock, `${j.weeklyHours} hrs/week`, 'Work Hours'], [Users, j.vacancies, 'Vacancies'], [MapPin, j.location, 'Location']].map(([Icon, v, l]) => (
                  <div key={l} className="rounded-xl border border-brand/15 bg-brand-soft p-3 text-center"><Icon size={18} className="mx-auto text-brand" /><b className="mt-1 block text-sm">{v}</b><span className="text-xs text-muted">{l}</span></div>
                ))}
              </div>
              <h3 className="font-bold">Job Description</h3><Bullets text={j.description} />
              <h3 className="font-bold">Eligibility</h3><Bullets text={j.eligibility || 'Open to all LPU students.'} />
            </Card>
            <Card>
              <Button className="w-full" disabled={j.status !== 'open' || !!mine} loading={apply.isPending} onClick={() => apply.mutate(j._id)}>{mine ? 'Applied' : 'Apply for this Job'}</Button>
              {mine && (
                <div className="mt-3 text-center text-sm">Status: <Badge status={mine.status} />
                  {['applied', 'under_review'].includes(mine.status) && <button onClick={() => withdraw.mutate(mine._id)} className="mt-2 block w-full text-xs font-semibold text-bad hover:underline">Withdraw application</button>}
                </div>
              )}
              <h3 className="mb-1 mt-5 text-sm font-bold">Job Overview</h3>
              <DetailRows rows={[['Posted On', fmtDate(j.createdAt)], ['Last Date', j.applicationDeadline ? fmtDate(j.applicationDeadline) : 'Open'], ['Job Type', j.type], ['Location', j.location]]} />
            </Card>
          </div>
        )}
      </QueryBoundary>
    </>
  );
}
