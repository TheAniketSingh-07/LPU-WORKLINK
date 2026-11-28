import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button, Logo, ThemeToggle } from '../ui';

export default function Navbar() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const links = [['Home', '#home', true], ['Jobs', user ? '/jobs' : '/login'], ['Departments', '#departments'], ['About', '#about']];
  const item = (l, cls) => (l[1].startsWith('#')
    ? <a key={l[0]} href={l[1]} onClick={() => setOpen(false)} className={cls(l[2])}>{l[0]}</a>
    : <Link key={l[0]} to={l[1]} onClick={() => setOpen(false)} className={cls(false)}>{l[0]}</Link>);
  const desktop = (active) => `relative py-2 text-[15px] font-medium transition hover:text-brand ${active ? 'text-brand after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-brand' : ''}`;
  return (
    <header className="sticky top-0 z-40 border-b border-line/60 bg-bg/80 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 lg:px-10">
        <Link to="/"><Logo size={52} divider /></Link>
        <nav className="hidden items-center gap-9 lg:flex">{links.map((l) => item(l, desktop))}</nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          {user ? <Link to="/dashboard"><Button>Dashboard</Button></Link> : (
            <div className="hidden items-center gap-3 sm:flex">
              <Link to="/login"><Button variant="outline" className="rounded-2xl px-7">Login</Button></Link>
              <Link to="/register"><Button className="rounded-2xl px-7">Register</Button></Link>
            </div>
          )}
          <button onClick={() => setOpen(!open)} aria-label="Menu" className="grid size-10 place-items-center rounded-full border border-line bg-surface lg:hidden">{open ? <X size={19} /> : <Menu size={19} />}</button>
        </div>
      </div>
      {open && (
        <div className="animate-fade-in flex flex-col gap-1 border-t border-line bg-surface px-5 py-3 lg:hidden">
          {links.map((l) => item(l, () => 'rounded-lg px-3 py-3 font-medium hover:bg-brand-soft'))}
          {!user && <div className="mt-2 flex gap-3"><Link className="flex-1" to="/login"><Button variant="outline" className="w-full">Login</Button></Link><Link className="flex-1" to="/register"><Button className="w-full">Register</Button></Link></div>}
        </div>
      )}
    </header>
  );
}
