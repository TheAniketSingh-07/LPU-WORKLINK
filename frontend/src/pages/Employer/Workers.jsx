import { useWorkers } from '../../hooks/useData';
import { DataTable, PageHeader, QueryBoundary } from '../../components/ui';
import Person from '../../components/shared/Person';

export default function Workers() {
  const workers = useWorkers();
  return (
    <>
      <PageHeader title="Assigned Students" subtitle="Students currently working under your jobs." />
      <QueryBoundary query={workers}>
        {(list) => <DataTable columns={['Student', 'University ID', 'Course', 'Job', 'Rate', 'Weekly limit']} empty="No students assigned yet."
          rows={list.map((a) => [<Person user={a.studentId} />, a.studentId?.universityId, a.studentId?.course, a.jobId?.title, `₹${a.jobId?.hourlyRate}/hr`, `${a.jobId?.weeklyHours} hrs`])} />}
      </QueryBoundary>
    </>
  );
}
