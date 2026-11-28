// Label / value rows used inside modals and side panels
export default function DetailRows({ rows }) {
  return rows.map(([label, value]) => (
    <div key={label} className="flex justify-between gap-4 border-b border-line/60 py-2.5 text-sm last:border-0">
      <span className="text-muted">{label}</span><b className="text-right font-semibold">{value || '-'}</b>
    </div>
  ));
}
