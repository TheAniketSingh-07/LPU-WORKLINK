import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, Lock, User } from 'lucide-react';
import { loginSchema } from '../../schemas';
import { useAuth } from '../../context/AuthContext';
import { errMsg } from '../../services/api';
import { Button, Input, Modal } from '../../components/ui';
import logo from '../../assets/images/logo.png';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [show, setShow] = useState(false);
  const [forgot, setForgot] = useState(false);
  const [hint, setHint] = useState('');
  const [serverError, setServerError] = useState('');
  const { register, handleSubmit, setFocus, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { identifier: '', password: '', remember: true },
  });

  const onSubmit = async (v) => {
    setServerError('');
    try {
      await login({ email: v.identifier, password: v.password }, v.remember);
      navigate(location.state?.from || '/dashboard', { replace: true });
    } catch (e) { setServerError(errMsg(e)); }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <p className="mb-5 text-center text-sm text-muted">Login to your LPU WorkLink account</p>
      <Input icon={User} placeholder="University Email / Student ID  e.g. 12405678@lpu.in" autoComplete="username" error={errors.identifier} {...register('identifier')} />
      <Input icon={Lock} type={show ? 'text' : 'password'} placeholder="Password" autoComplete="current-password" error={errors.password} {...register('password')}
        right={<button type="button" onClick={() => setShow(!show)} aria-label="Show password" className="text-muted hover:text-ink">{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>} />
      <div className="mb-5 flex items-center justify-between text-sm">
        <label className="flex cursor-pointer items-center gap-2"><input type="checkbox" className="size-4 accent-[#f36c0b]" {...register('remember')} />Remember me</label>
        <button type="button" onClick={() => setForgot(true)} className="font-semibold text-brand hover:underline">Forgot Password?</button>
      </div>
      {serverError && <p role="alert" className="mb-4 rounded-xl bg-bad-soft p-3 text-sm text-bad">{serverError}</p>}
      <Button className="w-full" loading={isSubmitting}>Login</Button>
      <div className="my-4 flex items-center gap-3 text-xs text-muted"><span className="h-px flex-1 bg-line" />or<span className="h-px flex-1 bg-line" /></div>
      <Button type="button" variant="outline" className="w-full !text-ink" onClick={() => { setFocus('identifier'); setHint('Type your University ID (for example 12405678) in the first field, then your password.'); }}>
        <img src={logo} alt="" className="size-6 rounded-full" />Login with LPU ID
      </Button>
      {hint && <p className="mt-3 text-center text-xs text-muted">{hint}</p>}
      {forgot && (
        <Modal title="Forgot your password?" onClose={() => setForgot(false)}>
          <p className="mb-4 text-sm text-muted">Passwords are reset by your department administrator. Ask them to open <b className="text-ink">Users → View</b> in the admin dashboard and set a temporary password for you. After you log in, change it from <b className="text-ink">Profile</b>.</p>
          <Button type="button" onClick={() => setForgot(false)}>Got it</Button>
        </Modal>
      )}
    </form>
  );
}
