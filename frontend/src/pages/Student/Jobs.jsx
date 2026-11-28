import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useApply, useDepartments, useJobs, useMyApplications } from '../../hooks/useData';
import useDebounce from '../../hooks/useDebounce';
import { Chips, EmptyState, Input, PageHeader, QueryBoundary, Select } from '../../components/ui';
import JobCard from '../../components/shared/JobCard';

const CATEGORIES = [['', 'All Jobs'], ['Technical', 'Technical'], ['Event', 'Event'], ['Administrative', 'Administrative'], ['Research', 'Research']];

export default function Jobs() {
  // Filters live in the URL (?q=lab&category=Technical) so they survive refresh and can be shared
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const department = params.get('department') || '';
  const category = params.get('category') || '';
  const setParam = useCallback((key, value) => setParams((p) => { const n = new URLSearchParams(p); value ? n.set(key, value) : n.delete(key); return n; }, { replace: true }), [setParams]);

  const [text, setText] = useState(q);
  const debounced = useDebounce(text); // wait until typing pauses before querying the API
  useEffect(() => { setParam('q', debounced); }, [debounced, setParam]);

  const jobs = useJobs({ q, department, category });
  const { data: departments } = useDepartments();
  const { data: applications } = useMyApplications();
  const apply = useApply();
  const applied = useMemo(() => new Set((applications || []).map((a) => a.jobId?._id)), [applications]);
  const onApply = useCallback((job) => apply.mutate(job._id), [apply.mutate]);

  return (
    <>
      <PageHeader title="Find On-Campus Jobs" subtitle="Explore part-time opportunities across LPU departments." />
      <div className="grid gap-x-4 sm:grid-cols-[2fr_1fr]">
        <Input icon={Search} placeholder="Search jobs (e.g. lab, event, library)" value={text} onChange={(e) => setText(e.target.value)} />
        <Select value={department} onChange={(e) => setParam('department', e.target.value)}>
          <option value="">All Departments</option>
          {(departments || []).map((d) => <option key={d._id} value={d._id}>{d.name}</option>)}
        </Select>
      </div>
      <Chips value={category} onChange={(v) => setParam('category', v)} items={CATEGORIES} />
      <QueryBoundary query={jobs}>
        {(list) => list.length
          ? list.map((j) => <JobCard key={j._id} job={j} applied={applied.has(j._id)} onApply={onApply} busy={apply.isPending && apply.variables === j._id} />)
          : <EmptyState text="No jobs match your search. New jobs appear here as soon as departments publish them." />}
      </QueryBoundary>
    </>
  );
}
