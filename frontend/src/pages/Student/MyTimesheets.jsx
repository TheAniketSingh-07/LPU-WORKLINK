import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Plus } from 'lucide-react';
import { timesheetsApi } from '../../services/endpoints';
import { timesheetSchema } from '../../schemas';
import { useAction, useMyApplications, useMyTimesheets } from '../../hooks/useData';
import { Badge, Button, DataTable, Input, Modal, PageHeader, QueryBoundary, Select } from '../../components/ui';
import { mondayOf, weekRange } from '../../utils/format';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function TimesheetModal({ jobs, initial, onClose }) {
  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    resolver: zodResolver(timesheetSchema),
    defaultValues: { jobId: initial?.jobId || jobs[0]?.jobId._id, week: initial?.week || '', hours: initial?.hours || Array(7).fill('') },
  });
  const hours = watch('hours');
  const jobId = watch('jobId');
  // plain calculation on every render: React Hook Form edits this array in place, so useMemo would never notice a change
  const total = hours.reduce((s, h) => s + (Number(h) || 0), 0);
  const job = jobs.find((a) => a.jobId._id === jobId)?.jobId;
  const over = job && total > job.weeklyHours;
  const submit = useAction(timesheetsApi.submit, { success: 'Timesheet submitted for approval', onSuccess: onClose });

  const onSubmit = (v) => {
    const monday = mondayOf(v.week);
    submit.mutate({
      jobId: v.jobId,
      weekStart: monday.toISOString(),
      entries: v.hours.map((h, i) => ({ date: new Date(monday.getTime() + i * 864e5).toISOString(), hours: h })),
    });
  };
  return (
    <Modal title={initial ? 'Resubmit timesheet' : 'Add Timesheet'} onClose={onClose} wide>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="grid gap-x-4 sm:grid-cols-2">
          <Select label="Job" error={errors.jobId} {...register('jobId')}>{jobs.map((a) => <option key={a._id} value={a.jobId._id}>{a.jobId.title}</option>)}</Select>
          <Input label="Any date in the week" type="date" error={errors.week} {...register('week')} />
        </div>
        <p className="mb-1.5 text-[13px] font-semibold">Hours worked each day</p>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
          {DAYS.map((d, i) => <Input key={d} label={d} type="number" min="0" max="24" step="0.5" wrapClass="!mb-2" error={errors.hours?.[i]} {...register(`hours.${i}`)} />)}
        </div>
        <p className={`mb-4 text-sm ${over ? 'text-bad' : 'text-muted'}`}>Total: <b>{total} hrs</b>{job && ` · this job allows ${job.weeklyHours} hrs/week`}</p>
        <Button className="w-full" loading={submit.isPending} disabled={total <= 0 || over}>Submit timesheet</Button>
      </form>
    </Modal>
  );
}

export default function MyTimesheets() {
  const sheets = useMyTimesheets();
  const { data: applications } = useMyApplications();
  const [modal, setModal] = useState(null);
  const jobs = useMemo(() => (applications || []).filter((a) => a.status === 'selected'), [applications]);
  const resubmit = (t) => setModal({ jobId: t.jobId._id, week: t.weekStart.slice(0, 10), hours: Array.from({ length: 7 }, (_, i) => t.dailyEntries.find((x) => new Date(x.date).getTime() === new Date(t.weekStart).getTime() + i * 864e5)?.hours ?? '') });
  return (
    <>
      <PageHeader title="My Timesheets" subtitle="Log your working hours and track approval status.">
        <Button disabled={!jobs.length} onClick={() => setModal({})}><Plus size={16} />Add Timesheet</Button>
      </PageHeader>
      {!jobs.length && <div className="mb-4 rounded-xl bg-warn-soft p-4 text-sm text-warn">You can add timesheets once a department selects you for a job.</div>}
      <QueryBoundary query={sheets}>
        {(list) => (
          <DataTable columns={['Week', 'Job', 'Hours Submitted', 'Status', 'Supervisor Remark', '']} empty="No timesheets yet."
            rows={list.map((t) => [weekRange(t), t.jobId?.title, `${t.totalHours} hrs`, <Badge status={t.status} />, t.supervisorRemarks || '—', t.status === 'rejected' ? <Button size="sm" variant="outline" onClick={() => resubmit(t)}>Resubmit</Button> : ''])} />
        )}
      </QueryBoundary>
      {modal && <TimesheetModal jobs={jobs} initial={modal.week ? modal : null} onClose={() => setModal(null)} />}
    </>
  );
}
