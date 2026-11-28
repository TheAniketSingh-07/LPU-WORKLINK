import { Download } from 'lucide-react';
import { useEarnings } from '../../hooks/useData';
import { Badge, Button, DataTable, PageHeader, QueryBoundary, StatGrid } from '../../components/ui';
import { fmtDate, inr, monthLabel, weekRange } from '../../utils/format';

const downloadCsv = (weeks) => {
  const rows = [['Week start', 'Job', 'Hours', 'Rate', 'Amount'], ...weeks.map((t) => [fmtDate(t.weekStart), t.jobId?.title, t.totalHours, t.rate, t.totalHours * t.rate])];
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([rows.map((r) => r.join(',')).join('\n')], { type: 'text/csv' }));
  a.download = 'my-earnings.csv';
  a.click();
};

export default function MyEarnings() {
  const earnings = useEarnings();
  return (
    <>
      <PageHeader title="My Earnings" subtitle="Track your approved hours and total earnings.">
        {earnings.data?.weeks.length > 0 && <Button variant="outline" onClick={() => downloadCsv(earnings.data.weeks)}><Download size={16} />Download CSV</Button>}
      </PageHeader>
      <QueryBoundary query={earnings}>
        {(d) => (
          <>
            <StatGrid tones={['brand', 'brand', 'brand']} items={[{ label: 'Total Earnings', value: inr(d.totalEarnings) }, { label: 'Total Approved Hours', value: `${d.totalHours} hrs` }, { label: 'Completed Weeks', value: d.weeks.length }]} />
            <h2 className="mb-3 mt-8 text-lg font-bold">Monthly Summary</h2>
            <DataTable columns={['Month', 'Amount']} empty="Approved timesheets will appear here." rows={d.months.map((m) => [monthLabel(m.month), inr(m.amount)])} />
            <h2 className="mb-3 mt-8 text-lg font-bold">Earning History</h2>
            <DataTable columns={['Week', 'Job', 'Hours', 'Rate', 'Amount', 'Status']} empty="No approved weeks yet."
              rows={d.weeks.map((t) => [weekRange(t), t.jobId?.title, `${t.totalHours} hrs`, `₹${t.rate}/hr`, inr(t.totalHours * t.rate), <Badge status="approved" />])} />
          </>
        )}
      </QueryBoundary>
    </>
  );
}
