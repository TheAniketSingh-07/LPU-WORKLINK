import { memo } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, CalendarDays, ClipboardList, Cpu, Microscope } from 'lucide-react';
import { Button } from '../ui';

const ICONS = { Technical: Cpu, Event: CalendarDays, Administrative: ClipboardList, Research: Microscope, Other: Briefcase };

// memo(): re-renders only when its own props change, so typing in the search box doesn't redraw every card
function JobCard({ job, applied, onApply, busy }) {
  const Icon = ICONS[job.category] || Briefcase;
  return (
    <div className="mb-3 flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-surface p-4 shadow-card transition duration-200 hover:-translate-y-0.5 hover:border-brand/40 sm:px-5">
      <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand"><Icon size={22} /></div>
      <div className="min-w-0 flex-1">
        <Link to={`/jobs/${job._id}`} className="font-bold transition hover:text-brand">{job.title}</Link>
        <p className="mt-0.5 text-[13px] text-muted">{job.department?.name} • {job.type} • {job.vacancies} {job.vacancies > 1 ? 'Vacancies' : 'Vacancy'}</p>
        <p className="mt-0.5 text-[13px] text-muted"><b className="text-ink">₹{job.hourlyRate}/hr</b> • {job.weeklyHours} hrs/week</p>
      </div>
      <Button className="w-full sm:w-auto" disabled={applied} loading={busy} onClick={() => onApply(job)}>{applied ? 'Applied' : 'Apply'}</Button>
    </div>
  );
}
export default memo(JobCard);
