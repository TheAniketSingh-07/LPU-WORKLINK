import { cn } from '../../utils/cn';

const tone = (s) =>
  /approved|selected|shortlisted|active|open/.test(s) ? 'bg-ok-soft text-ok'
  : /pending|review|applied/.test(s) ? 'bg-warn-soft text-warn'
  : /rejected|suspended|closed|inactive/.test(s) ? 'bg-bad-soft text-bad'
  : 'bg-surface-2 text-muted';
const label = (s) => String(s).replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

// <Badge status="under_review" /> -> "Under Review" in the right colour
export default function Badge({ status, children }) {
  return <span className={cn('inline-block whitespace-nowrap rounded-lg px-3 py-1 text-xs font-semibold', tone(String(status)))}>{children || label(status)}</span>;
}
