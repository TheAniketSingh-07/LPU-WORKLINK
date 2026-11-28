import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { jobsApi } from '../../services/endpoints';
import { jobSchema } from '../../schemas';
import { useAuth } from '../../context/AuthContext';
import { useAction, useDepartments, useJob, useSupervisors } from '../../hooks/useData';
import { Button, Card, Input, PageHeader, Select, Textarea } from '../../components/ui';
import { compact } from '../../utils/format';

const EMPTY = { title: '', description: '', department: '', category: 'Technical', supervisorId: '', hourlyRate: '', weeklyHours: '', vacancies: '', eligibility: '', location: 'LPU Campus', applicationDeadline: '' };

// One form for both creating (/post-job) and editing (/post-job/:id)
export default function PostJob() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data: departments } = useDepartments();
  const { data: supervisors } = useSupervisors();
  const existing = useJob(id);
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ resolver: zodResolver(jobSchema), defaultValues: EMPTY });

  useEffect(() => {
    const j = existing.data;
    if (id && j) reset({ ...EMPTY, ...j, department: j.department?._id || '', supervisorId: j.supervisorId || '', applicationDeadline: j.applicationDeadline?.slice(0, 10) || '' });
  }, [id, existing.data, reset]);

  const save = useAction((v) => (id ? jobsApi.update({ id, ...v }) : jobsApi.create(v)), { success: id ? 'Job updated' : 'Job published. Students can see it now.', onSuccess: () => navigate('/manage-jobs') });
  const approved = user.accountStatus === 'active';

  return (
    <>
      <PageHeader title={id ? 'Edit Job' : 'Post a Job'} subtitle="Published jobs appear instantly for every student." />
      {!approved && <div className="mb-4 rounded-xl bg-warn-soft p-4 text-sm text-warn">Your employer account is awaiting administrator approval. You can post jobs once it is authorised.</div>}
      <Card className="p-6">
        <form onSubmit={handleSubmit((v) => save.mutate(compact(v)))} noValidate>
          <Input label="Job title" error={errors.title} {...register('title')} />
          <Textarea label="Description (one point per line reads best)" rows={4} error={errors.description} {...register('description')} />
          <div className="grid gap-x-4 sm:grid-cols-3">
            <Select label="Department" error={errors.department} {...register('department')}><option value="">Select</option>{(departments || []).map((d) => <option key={d._id} value={d._id}>{d.name}</option>)}</Select>
            <Select label="Category" error={errors.category} {...register('category')}>{['Technical', 'Event', 'Administrative', 'Research', 'Other'].map((c) => <option key={c}>{c}</option>)}</Select>
            <Select label="Supervisor (approves timesheets)" error={errors.supervisorId} {...register('supervisorId')}><option value="">Select</option>{(supervisors || []).map((s) => <option key={s._id} value={s._id}>{s.name}</option>)}</Select>
          </div>
          <div className="grid gap-x-4 sm:grid-cols-4">
            <Input label="Hourly pay (₹)" type="number" min="0" error={errors.hourlyRate} {...register('hourlyRate')} />
            <Input label="Weekly hours" type="number" min="1" max="40" error={errors.weeklyHours} {...register('weeklyHours')} />
            <Input label="Vacancies" type="number" min="1" error={errors.vacancies} {...register('vacancies')} />
            <Input label="Last date to apply" type="date" {...register('applicationDeadline')} />
          </div>
          <div className="grid gap-x-4 sm:grid-cols-2">
            <Input label="Eligibility" placeholder="e.g. Minimum CGPA 6.0" {...register('eligibility')} />
            <Input label="Location" {...register('location')} />
          </div>
          <Button loading={save.isPending} disabled={!approved}>{id ? 'Save changes' : 'Publish job'}</Button>
        </form>
      </Card>
    </>
  );
}
