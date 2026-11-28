import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Search } from 'lucide-react';
import { adminApi } from '../../services/endpoints';
import { supervisorSchema } from '../../schemas';
import { useAction, useAdminUsers } from '../../hooks/useData';
import useDebounce from '../../hooks/useDebounce';
import { Badge, Button, Chips, DataTable, Input, Modal, PageHeader, QueryBoundary } from '../../components/ui';
import Person from '../../components/shared/Person';
import UserModal from './UserModal';

function AddSupervisor({ onClose }) {
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(supervisorSchema), defaultValues: { name: '', email: '', password: '' } });
  const add = useAction(adminApi.addUser, { success: 'Supervisor added', onSuccess: onClose });
  return (
    <Modal title="Add supervisor" onClose={onClose}>
      <form onSubmit={handleSubmit((v) => add.mutate({ ...v, role: 'supervisor' }))} noValidate>
        <Input label="Name" error={errors.name} {...register('name')} />
        <Input label="Email" type="email" error={errors.email} {...register('email')} />
        <Input label="Temporary password" type="password" error={errors.password} {...register('password')} />
        <Button loading={add.isPending}>Add supervisor</Button>
      </form>
    </Modal>
  );
}

export default function Users() {
  const users = useAdminUsers();
  const [role, setRole] = useState('');
  const [text, setText] = useState('');
  const search = useDebounce(text, 250);
  const [view, setView] = useState(null);
  const [adding, setAdding] = useState(false);
  const rows = useMemo(() => (users.data || []).filter((u) => (!role || u.role === role) && (!search || `${u.name} ${u.email} ${u.universityId || ''}`.toLowerCase().includes(search.toLowerCase()))), [users.data, role, search]);
  return (
    <>
      <PageHeader title="User Management" subtitle="Manage students, employers, supervisors and admins."><Button onClick={() => setAdding(true)}>Add Supervisor</Button></PageHeader>
      <Input icon={Search} placeholder="Search by name, email or ID" value={text} onChange={(e) => setText(e.target.value)} />
      <Chips value={role} onChange={setRole} items={[['', 'All'], ['student', 'Students'], ['employer', 'Employers'], ['supervisor', 'Supervisors'], ['admin', 'Admins']]} />
      <QueryBoundary query={users}>
        {() => <DataTable columns={['Name', 'Role', 'Department', 'Status', 'Action']} empty="No users found."
          rows={rows.map((u) => [<Person user={u} sub={u.email} />, <span className="capitalize">{u.role}</span>, u.department?.name || '-', <Badge status={u.accountStatus} />, <Button size="sm" variant="outline" onClick={() => setView(u)}>View</Button>])} />}
      </QueryBoundary>
      {view && <UserModal user={view} onClose={() => setView(null)} />}
      {adding && <AddSupervisor onClose={() => setAdding(false)} />}
    </>
  );
}
