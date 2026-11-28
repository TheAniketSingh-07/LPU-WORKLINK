import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Bell, Menu } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../hooks/useData';
import { Avatar, ThemeToggle } from '../ui';

export default function Topbar({ live, onMenu }) {
  const { user } = useAuth();
  const { data: notes } = useNotifications();
  const unread = useMemo(() => (notes || []).filter((n) => !n.read).length, [notes]);
  return (
    <header className="sticky top-0 z-30 flex items-center gap-3 bg-bg/80 px-4 py-3 backdrop-blur-md sm:px-8">
      <button onClick={onMenu} aria-label="Open menu" className="grid size-10 place-items-center rounded-full border border-line bg-surface lg:hidden"><Menu size={19} /></button>
      <div className="ml-auto flex items-center gap-3">
        <span title={live ? 'Receiving live updates' : 'Reconnecting…'} className="hidden items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium text-muted sm:flex">
          <span className={`size-2 rounded-full ${live ? 'animate-pulse bg-ok' : 'bg-warn'}`} />{live ? 'Live' : 'Connecting'}
        </span>
        <ThemeToggle />
        <Link to="/notifications" aria-label="Notifications" className="relative grid size-10 place-items-center rounded-full border border-line bg-surface transition hover:border-brand hover:text-brand">
          <Bell size={18} />
          {unread > 0 && <span className="absolute -right-1 -top-1 min-w-5 rounded-full bg-brand px-1 text-center text-[10px] font-bold leading-5 text-white">{unread > 9 ? '9+' : unread}</span>}
        </Link>
        <Link to="/profile" aria-label="Profile"><Avatar user={user} size={40} /></Link>
      </div>
    </header>
  );
}
