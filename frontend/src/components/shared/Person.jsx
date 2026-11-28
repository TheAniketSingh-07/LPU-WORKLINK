import { Avatar } from '../ui';

export default function Person({ user, sub }) {
  return (
    <div className="flex items-center gap-3">
      <Avatar user={user} size={34} />
      <div className="leading-tight">
        <div className="font-medium">{user?.name}</div>
        {sub && <div className="text-xs text-muted">{sub}</div>}
      </div>
    </div>
  );
}
