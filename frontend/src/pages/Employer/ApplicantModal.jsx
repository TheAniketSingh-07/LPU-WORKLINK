import { useState } from 'react';
import { applicationsApi } from '../../services/endpoints';
import { useAction } from '../../hooks/useData';
import { Avatar, Badge, Button, Modal, Textarea } from '../../components/ui';
import DetailRows from '../../components/shared/DetailRows';
import { fmtDate } from '../../utils/format';

export default function ApplicantModal({ application: a, onClose }) {
  const [remarks, setRemarks] = useState(a.employerRemarks || '');
  const set = useAction(applicationsApi.setStatus, { success: 'Application updated', onSuccess: onClose });
  const go = (status) => set.mutate({ id: a._id, status, remarks });
  const s = a.studentId;
  return (
    <Modal title="Applicant" onClose={onClose}>
      <div className="mb-3 flex items-center gap-4"><Avatar user={s} size={60} /><div><b className="text-lg">{s?.name}</b><p className="text-sm text-muted">{s?.email}</p></div></div>
      <DetailRows rows={[['University ID', s?.universityId], ['Course', s?.course], ['Semester', s?.semester], ['Applied for', a.jobId?.title], ['Applied on', fmtDate(a.appliedAt)]]} />
      <div className="mb-4 flex justify-between py-2.5 text-sm"><span className="text-muted">Status</span><Badge status={a.status} /></div>
      <Textarea label="Remarks (optional)" rows={2} value={remarks} onChange={(e) => setRemarks(e.target.value)} />
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="outline" onClick={() => go('under_review')}>Under Review</Button>
        <Button size="sm" variant="outline" onClick={() => go('shortlisted')}>Shortlist</Button>
        <Button size="sm" variant="success" onClick={() => go('selected')}>Select</Button>
        <Button size="sm" variant="danger" onClick={() => go('rejected')}>Reject</Button>
      </div>
    </Modal>
  );
}
