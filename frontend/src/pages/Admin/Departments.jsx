import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { adminApi } from '../../services/endpoints';
import { departmentSchema } from '../../schemas';
import { useAction, useAdminDepartments } from '../../hooks/useData';
import { Badge, Button, Card, DataTable, Input, PageHeader, QueryBoundary } from '../../components/ui';

export default function Departments() {
  const departments = useAdminDepartments();
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ resolver: zodResolver(departmentSchema), defaultValues: { name: '', contactEmail: '', description: '' } });
  const add = useAction(adminApi.addDepartment, { success: 'Department added', onSuccess: () => reset() });
  const update = useAction(adminApi.updateDepartment, { success: 'Department updated' });
  return (
    <>
      <PageHeader title="Departments" subtitle="Departments that can post jobs and appear in filters." />
      <Card className="mb-6">
        <form onSubmit={handleSubmit((v) => add.mutate(v))} noValidate className="grid items-start gap-x-4 sm:grid-cols-[1fr_1fr_1fr_auto]">
          <Input label="Name" error={errors.name} {...register('name')} />
          <Input label="Contact email" error={errors.contactEmail} {...register('contactEmail')} />
          <Input label="Description" {...register('description')} />
          <Button className="sm:mt-[26px]" loading={add.isPending}>Add</Button>
        </form>
      </Card>
      <QueryBoundary query={departments}>
        {(list) => <DataTable columns={['Name', 'Contact', 'Status', '']} rows={list.map((d) => [<b>{d.name}</b>, d.contactEmail || '-', <Badge status={d.status} />,
          <Button size="sm" variant="outline" onClick={() => update.mutate({ id: d._id, status: d.status === 'active' ? 'inactive' : 'active' })}>{d.status === 'active' ? 'Deactivate' : 'Activate'}</Button>])} />}
      </QueryBoundary>
    </>
  );
}
