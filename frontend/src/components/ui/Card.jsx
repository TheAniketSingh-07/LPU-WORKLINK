import { cn } from '../../utils/cn';

export default function Card({ className, children, ...props }) {
  return (
    <div className={cn('rounded-2xl border border-line bg-surface p-5 shadow-card', className)} {...props}>
      {children}
    </div>
  );
}
