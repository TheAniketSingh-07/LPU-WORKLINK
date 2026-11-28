import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { adminApi } from '../../services/endpoints';
import { resetSchema } from '../../schemas';
import { useAction } from '../../hooks/useData';
import { Avatar, Badge, Button, Input, Modal } from '../../components/ui';
import DetailRows from '../../components/shared/DetailRows';
import { fmtDate } from '../../utils/format';

export default function UserModal({ user: u, onClose }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ resolver: zodResolver(resetSchema), defaultValues: { password: '' } });
  const setStatus = useAction(adminApi.setStatus, { success: 'Account updated', onSuccess: onClose });
  const resetPw = useAction(adminApi.resetPassword, { success: 'Password reset', onSuccess: () => reset() });
  return (
    <Modal title="User details" onClose={onClose}>
      <div className="mb-3 flex items-center gap-4"><Avatar user={u} size={60} /><div><b className="text-lg">{u.name}</b><p className="text-sm text-muted">{u.email}</p></div></div>
      <DetailRows rows={[['Role', <span className="capitalize">{u.role}</span>], ['University ID', u.universityId], ['Department', u.department?.name], ['Course', u.course], ['Joined', fmtDate(u.createdAt)]]} />
      <div className="flex justify-between py-2.5 text-sm"><span className="text-muted">Status</span><Badge status={u.accountStatus} /></div>
      <div className="my-4 flex gap-2">
        {u.accountStatus !== 'active' && <Button size="sm" variant="success" onClick={() => setStatus.mutate({ id: u._id, accountStatus: 'active' })}>{u.accountStatus === 'pending' ? 'Authorize' : 'Activate'}</Button>}
        {u.accountStatus !== 'suspended' && <Button size="sm" variant="danger" onClick={() => setStatus.mutate({ id: u._id, accountStatus: 'suspended' })}>Suspend</Button>}
      </div>
      <form onSubmit={handleSubmit((v) => resetPw.mutate({ id: u._id, password: v.password }))} noValidate className="flex items-start gap-3">
        <Input label="Set a temporary password" type="password" wrapClass="flex-1 !mb-0" error={errors.password} {...register('password')} />
        <Button variant="outline" className="mt-[26px]" loading={resetPw.isPending}>Reset</Button>
      </form>
    </Modal>
  );
}
