import { Suspense, useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import Topbar from '../components/layout/Topbar';
import useRealtime from '../hooks/useRealtime';
import { Skeleton } from '../components/ui';
import { cn } from '../utils/cn';

export default function DashboardLayout() {
  const live = useRealtime(); // keeps every page in sync with the server in real time
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  return (
    <div className="min-h-screen bg-bg">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-line bg-surface lg:block"><Sidebar /></aside>
      {/* mobile drawer */}
      <div className={cn('fixed inset-0 z-50 lg:hidden', open ? '' : 'pointer-events-none')}>
        <div onClick={() => setOpen(false)} className={cn('absolute inset-0 bg-black/50 transition-opacity', open ? 'opacity-100' : 'opacity-0')} />
        <aside className={cn('absolute inset-y-0 left-0 w-72 bg-surface shadow-2xl transition-transform duration-300', open ? 'translate-x-0' : '-translate-x-full')}><Sidebar onNavigate={() => setOpen(false)} /></aside>
      </div>
      <div className="lg:pl-64">
        <Topbar live={live} onMenu={() => setOpen(true)} />
        <main key={pathname} className="animate-fade-up mx-auto w-full max-w-6xl px-4 pb-12 sm:px-8">
          <Suspense fallback={<Skeleton className="h-64" />}><Outlet /></Suspense>
        </main>
      </div>
    </div>
  );
}
