import { cn } from '../../utils/cn';

const VARIANTS = {
  primary: 'border-brand bg-brand text-white hover:bg-brand-dark hover:shadow-lg hover:shadow-brand/25',
  outline: 'border-brand bg-surface text-brand hover:bg-brand-soft',
  danger: 'border-bad/40 bg-surface text-bad hover:bg-bad-soft',
  success: 'border-ok bg-ok text-surface hover:opacity-90',
  ghost: 'border-transparent bg-transparent text-ink hover:bg-surface-2',
};
export default function Button({ variant = 'primary', size = 'md', loading, className, children, disabled, ...props }) {
  return (
    <button
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl border font-semibold transition-all duration-200 active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-55',
        size === 'sm' ? 'px-3.5 py-1.5 text-[13px]' : 'px-5 py-2.5 text-sm',
        VARIANTS[variant],
        className,
      )}
      {...props}
    >
      {loading && <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />}
      {children}
    </button>
  );
}
