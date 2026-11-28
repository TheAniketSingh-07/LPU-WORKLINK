import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAdminUsers, useStats } from '../../hooks/useData';
import { Badge, Button, DataTable, PageHeader, QueryBoundary, StatGrid } from '../../components/ui';
import UserModal from '../Admin/UserModal';

export default function AdminDashboard() {
  const stats = useStats();
  const users = useAdminUsers();
  const [view, setView] = useState(null);
  return (
    <>
      <PageHeader title="Admin Dashboard" subtitle="Manage users, departments and platform activities." />
      <QueryBoundary query={stats} rows={1}>{(s) => <StatGrid items={s.slice(0, 4)} tones={['brand', 'brand', 'brand', 'brand']} />}</QueryBoundary>
      <div className="mb-3 mt-8 flex items-center justify-between"><h2 className="text-lg font-bold">User Management</h2><Link to="/users" className="text-sm font-semibold text-brand hover:underline">View All →</Link></div>
      <QueryBoundary query={users}>
        {(list) => <DataTable columns={['Name', 'Role', 'Department', 'Status', 'Action']}
          rows={list.slice(0, 6).map((u) => [u.name, <span className="capitalize">{u.role}</span>, u.department?.name || '-', <Badge status={u.accountStatus} />, <Button size="sm" variant="outline" onClick={() => setView(u)}>View</Button>])} />}
      </QueryBoundary>
      {view && <UserModal user={view} onClose={() => setView(null)} />}
    </>
  );
}
