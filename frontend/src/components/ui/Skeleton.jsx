import { cn } from '../../utils/cn';
import Logo from './Logo';

export const Skeleton = ({ className }) => <div className={cn('animate-pulse rounded-2xl bg-line/70', className)} />;
export const PageLoader = () => (
  <div className="grid min-h-screen place-items-center bg-bg"><div className="animate-pulse"><Logo size={64} /></div></div>
);
