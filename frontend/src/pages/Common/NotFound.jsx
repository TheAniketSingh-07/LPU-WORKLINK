import { Link } from 'react-router-dom';
import { Button, Logo } from '../../components/ui';

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center bg-bg p-6 text-center">
      <div className="animate-fade-up"><div className="mb-6 flex justify-center"><Logo size={64} /></div>
        <p className="text-7xl font-extrabold text-brand">404</p><h1 className="mt-2 text-2xl font-bold">Page not found</h1>
        <p className="mb-6 mt-1 text-muted">The page you are looking for does not exist.</p><Link to="/"><Button>Back to home</Button></Link></div>
    </div>
  );
}
