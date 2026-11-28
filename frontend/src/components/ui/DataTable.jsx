import EmptyState from './EmptyState';

// columns = ['Name','Status'], rows = [[cell, cell], ...]  (cells can be any JSX)
export default function DataTable({ columns, rows, empty = 'Nothing here yet.' }) {
  if (!rows.length) return <EmptyState text={empty} />;
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-surface shadow-card">
      <table className="w-full min-w-[580px] text-sm">
        <thead>
          <tr className="border-b border-line text-left text-[13px] text-muted">
            {columns.map((c) => <th key={c} className="px-4 py-3.5 font-semibold">{c}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-line/60 transition last:border-0 hover:bg-surface-2">
              {r.map((c, j) => <td key={j} className="px-4 py-3.5 align-middle">{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
