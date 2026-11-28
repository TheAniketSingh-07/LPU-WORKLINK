import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { timesheetsApi } from '../../services/endpoints';
import { rejectSchema } from '../../schemas';
import { useAction, useReviewTimesheets } from '../../hooks/useData';
import { Badge, Button, Chips, DataTable, Modal, PageHeader, QueryBoundary, Textarea } from '../../components/ui';
import Person from '../../components/shared/Person';
import DetailRows from '../../components/shared/DetailRows';
import { dayLabel, weekRange } from '../../utils/format';

function RejectModal({ sheet, onClose }) {
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(rejectSchema), defaultValues: { remarks: '' } });
  const decide = useAction(timesheetsApi.decide, { success: 'Timesheet rejected', onSuccess: onClose });
  return (
    <Modal title="Reject timesheet" onClose={onClose}>
      <p className="mb-4 text-sm text-muted">{sheet.studentId?.name} · {weekRange(sheet)} · {sheet.totalHours} hrs</p>
      <form onSubmit={handleSubmit((v) => decide.mutate({ id: sheet._id, status: 'rejected', remarks: v.remarks }))} noValidate>
        <Textarea label="Reason (required)" error={errors.remarks} {...register('remarks')} />
        <Button variant="danger" loading={decide.isPending}>Reject timesheet</Button>
      </form>
    </Modal>
  );
}

// Supervisors approve here (/approvals); employers see the same data read-only (/reports)
export default function Timesheets({ readonly }) {
  const sheets = useReviewTimesheets();
  const [filter, setFilter] = useState('');
  const [reject, setReject] = useState(null);
  const [view, setView] = useState(null);
  const approve = useAction(timesheetsApi.decide, { success: 'Timesheet approved' });
  const rows = useMemo(() => (sheets.data || []).filter((t) => !filter || t.status === filter), [sheets.data, filter]);
  return (
    <>
      <PageHeader title={readonly ? 'Work Reports' : 'Timesheet Approvals'} subtitle={readonly ? 'Submitted working hours and their approval status.' : 'Review and approve student working hours.'} />
      <Chips value={filter} onChange={setFilter} items={[['', 'All'], ['pending', 'Pending'], ['approved', 'Approved'], ['rejected', 'Rejected']]} />
      <QueryBoundary query={sheets}>
        {() => (
          <DataTable columns={['Student', 'Job', 'Week', 'Hours', 'Status', 'Action']} empty="No timesheets submitted yet."
            rows={rows.map((t) => [<Person user={t.studentId} />, t.jobId?.title, weekRange(t), `${t.totalHours} hrs`, <Badge status={t.status} />,
              <div className="flex gap-2">
                {!readonly && t.status === 'pending' && <><Button size="sm" variant="success" onClick={() => approve.mutate({ id: t._id, status: 'approved' })}>Approve</Button><Button size="sm" variant="danger" onClick={() => setReject(t)}>Reject</Button></>}
                <Button size="sm" variant="outline" onClick={() => setView(t)}>View</Button>
              </div>])} />
        )}
      </QueryBoundary>
      {reject && <RejectModal sheet={reject} onClose={() => setReject(null)} />}
      {view && (
        <Modal title="Timesheet details" onClose={() => setView(null)}>
          <p className="mb-3 text-sm text-muted">{view.studentId?.name} · {view.jobId?.title} · {weekRange(view)}</p>
          <DetailRows rows={[...view.dailyEntries.map((e) => [dayLabel(e.date), `${e.hours} hrs`]), ['Total', `${view.totalHours} hrs`]]} />
          <div className="flex justify-between py-2.5 text-sm"><span className="text-muted">Status</span><Badge status={view.status} /></div>
          {view.supervisorRemarks && <p className="mt-2 rounded-xl bg-surface-2 p-3 text-sm"><b>Remarks:</b> {view.supervisorRemarks}</p>}
        </Modal>
      )}
    </>
  );
}
