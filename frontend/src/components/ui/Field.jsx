import { cn } from '../../utils/cn';

export function Field({ label, error, hint, className, children }) {
  return (
    <div className={cn('mb-4', className)}>
      {label && <label className="mb-1.5 block text-[13px] font-semibold">{label}</label>}
      {children}
      {error && <p role="alert" className="mt-1 text-xs text-bad">{error.message || error}</p>}
      {hint && !error && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}
const base = 'w-full rounded-xl border bg-surface px-3.5 py-2.5 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-brand focus:ring-2 focus:ring-brand/25 disabled:bg-surface-2 disabled:text-muted';

// These wrappers receive {...register('field')} from React Hook Form, so they stay uncontrolled and fast
export function Input({ label, error, hint, icon: Icon, right, className, wrapClass, ...props }) {
  return (
    <Field label={label} error={error} hint={hint} className={wrapClass}>
      <div className="relative">
        {Icon && <Icon size={17} className="pointer-events-none absolute left-3.5 top-3 text-muted" />}
        <input className={cn(base, error ? 'border-bad' : 'border-line', Icon && 'pl-10', right && 'pr-11', className)} {...props} />
        {right && <span className="absolute right-3 top-2.5">{right}</span>}
      </div>
    </Field>
  );
}
export function Select({ label, error, hint, className, wrapClass, children, ...props }) {
  return (
    <Field label={label} error={error} hint={hint} className={wrapClass}>
      <select className={cn(base, error ? 'border-bad' : 'border-line', className)} {...props}>{children}</select>
    </Field>
  );
}
export function Textarea({ label, error, hint, className, wrapClass, ...props }) {
  return (
    <Field label={label} error={error} hint={hint} className={wrapClass}>
      <textarea rows={3} className={cn(base, error ? 'border-bad' : 'border-line', className)} {...props} />
    </Field>
  );
}
