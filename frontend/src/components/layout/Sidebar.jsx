import { useMemo } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../hooks/useData';
import { NAV } from '../../routes/navConfig';
import { Logo } from '../ui';
import { cn } from '../../utils/cn';

export default function Sidebar({ onNavigate }) {
  const { user, logout } = useAuth();
  const { data: notes } = useNotifications();
  const unread = useMemo(() => (notes || []).filter((n) => !n.read).length, [notes]);
  return (
    <div className="flex h-full flex-col gap-1 overflow-y-auto p-4">
      <Link to="/" className="mb-6 px-1"><Logo size={42} /></Link>
      {NAV[user.role].map(({ to, label, icon: Icon }) => (
        <NavLink key={to} to={to} onClick={onNavigate}
          className={({ isActive }) => cn('flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200', isActive ? 'bg-brand text-white shadow-md shadow-brand/25' : 'text-ink/80 hover:translate-x-0.5 hover:bg-brand-soft hover:text-brand')}>
          {({ isActive }) => (
            <>
              <Icon size={18} />
              {label}
              {to === '/notifications' && unread > 0 && <span className={cn('ml-auto rounded-full px-2 py-0.5 text-[11px] font-bold', isActive ? 'bg-white text-brand' : 'bg-brand text-white')}>{unread}</span>}
            </>
          )}
        </NavLink>
      ))}
      <button onClick={logout} className="mt-auto flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-bad transition hover:bg-bad-soft"><LogOut size={18} />Log out</button>
    </div>
  );
}
