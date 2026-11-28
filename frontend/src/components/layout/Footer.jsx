import { Link } from 'react-router-dom';
import { Logo } from '../ui';

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted sm:flex-row lg:px-10">
        <Logo size={40} />
        <p>Connecting Students. Creating Opportunities.</p>
        <div className="flex gap-5"><Link to="/login" className="hover:text-brand">Login</Link><Link to="/register" className="hover:text-brand">Register</Link></div>
      </div>
      <p className="pb-6 text-center text-xs text-muted">© {new Date().getFullYear()} LPU WorkLink · Lovely Professional University, Punjab, India</p>
    </footer>
  );
}
