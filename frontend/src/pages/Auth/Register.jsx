import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, GraduationCap, Building2 } from 'lucide-react';
import { registerSchema } from '../../schemas';
import { useAuth } from '../../context/AuthContext';
import { useDepartments } from '../../hooks/useData';
import { errMsg } from '../../services/api';
import { compact } from '../../utils/format';
import { cn } from '../../utils/cn';
import { Button, Input, Select } from '../../components/ui';

export default function Register() {
  const { register: signup } = useAuth();
  const navigate = useNavigate();
  const { data: departments } = useDepartments();
  const [show, setShow] = useState(false);
  const [serverError, setServerError] = useState('');
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: 'student', name: '', universityId: '', email: '', department: '', course: '', semester: '', password: '', confirm: '' },
  });
  const role = watch('role');
  const pwd = watch('password') || '';
  // useMemo: strength is recalculated only when the password changes
  const strength = useMemo(() => [pwd.length >= 8, /[A-Z]/.test(pwd), /\d/.test(pwd), /[^A-Za-z0-9]/.test(pwd)].filter(Boolean).length, [pwd]);

  const onSubmit = async ({ confirm, ...values }) => {
    setServerError('');
    try {
      await signup(compact(values));
      navigate('/dashboard', { replace: true });
    } catch (e) { setServerError(errMsg(e)); }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <p className="mb-4 text-center text-sm text-muted">Create your LPU WorkLink account</p>
      <div className="mb-4 grid grid-cols-2 gap-3">
        {[['student', 'Student', GraduationCap], ['employer', 'Employer / Department', Building2]].map(([r, label, Icon]) => (
          <label key={r} className={cn('flex cursor-pointer flex-col items-center gap-1 rounded-xl border p-3 text-center text-sm font-semibold transition', role === r ? 'border-brand bg-brand-soft text-brand' : 'border-line hover:border-brand/50')}>
            <input type="radio" value={r} className="sr-only" {...register('role')} /><Icon size={20} />{label}
          </label>
        ))}
      </div>
      <Input label="Full name" error={errors.name} {...register('name')} />
      {role === 'student' && (
        <>
          <Input label="University ID" placeholder="e.g. 12405678" error={errors.universityId} {...register('universityId')} />
          <div className="grid grid-cols-2 gap-3"><Input label="Course" placeholder="B.Tech (CSE)" {...register('course')} /><Input label="Semester" placeholder="4th" {...register('semester')} /></div>
        </>
      )}
      <Select label="Department" {...register('department')}><option value="">Select department</option>{(departments || []).map((d) => <option key={d._id} value={d._id}>{d.name}</option>)}</Select>
      <Input label="Email" type="email" autoComplete="email" error={errors.email} {...register('email')} />
      <Input label="Password" type={show ? 'text' : 'password'} autoComplete="new-password" error={errors.password} {...register('password')}
        right={<button type="button" onClick={() => setShow(!show)} aria-label="Show password" className="text-muted hover:text-ink">{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>} />
      {pwd && <div className="-mt-2 mb-4 flex gap-1.5">{[0, 1, 2, 3].map((n) => <span key={n} className={cn('h-1.5 flex-1 rounded-full transition-colors', n < strength ? (strength < 3 ? 'bg-warn' : 'bg-ok') : 'bg-line')} />)}</div>}
      <Input label="Confirm password" type="password" autoComplete="new-password" error={errors.confirm} {...register('confirm')} />
      {role === 'employer' && <p className="mb-4 rounded-xl bg-warn-soft p-3 text-xs text-warn">Employer accounts need administrator approval before you can post jobs.</p>}
      {serverError && <p role="alert" className="mb-4 rounded-xl bg-bad-soft p-3 text-sm text-bad">{serverError}</p>}
      <Button className="w-full" loading={isSubmitting}>Create account</Button>
    </form>
  );
}
