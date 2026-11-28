import { AlertTriangle } from 'lucide-react';
import { Skeleton } from './Skeleton';
import Button from './Button';
import { errMsg } from '../../services/api';

// Handles the three states every data screen needs: loading, error (with retry), and data.
//   <QueryBoundary query={useJobs()}>{(jobs) => ...}</QueryBoundary>
export default function QueryBoundary({ query, children, rows = 3 }) {
  if (query.isPending) return <div className="space-y-3">{[...Array(rows)].map((_, i) => <Skeleton key={i} className="h-20" />)}</div>;
  if (query.isError)
    return (
      <div className="rounded-2xl border border-bad/30 bg-bad-soft p-6 text-center">
        <AlertTriangle className="mx-auto mb-2 text-bad" />
        <p className="mb-3 text-sm text-bad">{errMsg(query.error)}</p>
        <Button size="sm" variant="outline" onClick={() => query.refetch()}>Try again</Button>
      </div>
    );
  return children(query.data);
}
