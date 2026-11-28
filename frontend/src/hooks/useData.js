// All server data hooks (React Query). Each hook = one cached, auto-refreshing query.
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { adminApi, applicationsApi, commonApi, jobsApi, timesheetsApi } from '../services/endpoints';
import { errMsg } from '../services/api';
import { useToast } from '../context/ToastContext';

export const useJobs = (params) => useQuery({ queryKey: ['jobs', params], queryFn: () => jobsApi.list(params), placeholderData: keepPreviousData });
export const useJob = (id) => useQuery({ queryKey: ['job', id], queryFn: () => jobsApi.one(id), enabled: !!id });
export const useMyJobs = () => useQuery({ queryKey: ['myJobs'], queryFn: jobsApi.mine });
export const useMyApplications = () => useQuery({ queryKey: ['myApplications'], queryFn: applicationsApi.mine });
export const useReceivedApplications = () => useQuery({ queryKey: ['received'], queryFn: applicationsApi.received });
export const useWorkers = () => useQuery({ queryKey: ['workers'], queryFn: applicationsApi.workers });
export const useMyTimesheets = () => useQuery({ queryKey: ['myTimesheets'], queryFn: timesheetsApi.mine });
export const useReviewTimesheets = () => useQuery({ queryKey: ['reviewTimesheets'], queryFn: timesheetsApi.review });
export const useEarnings = () => useQuery({ queryKey: ['earnings'], queryFn: timesheetsApi.earnings });
export const useStats = () => useQuery({ queryKey: ['stats'], queryFn: commonApi.stats });
export const usePublicStats = () => useQuery({ queryKey: ['publicStats'], queryFn: commonApi.publicStats, staleTime: 10_000 });
export const useDepartments = () => useQuery({ queryKey: ['departments'], queryFn: commonApi.departments });
export const useNotifications = () => useQuery({ queryKey: ['notifications'], queryFn: commonApi.notifications, refetchInterval: 60_000 });
export const useAdminUsers = () => useQuery({ queryKey: ['adminUsers'], queryFn: adminApi.users });
export const useAdminDepartments = () => useQuery({ queryKey: ['adminDepartments'], queryFn: adminApi.departments });
export const useAdminReports = () => useQuery({ queryKey: ['adminReports'], queryFn: adminApi.reports });
export const useSupervisors = () => useQuery({ queryKey: ['supervisors'], queryFn: adminApi.supervisors });

// Wraps any API write: toast on success/error, then refetch everything that is on screen
export function useAction(fn, { success, onSuccess } = {}) {
  const qc = useQueryClient();
  const toast = useToast();
  return useMutation({
    mutationFn: fn,
    onSuccess: (data) => {
      if (success) toast.success(success);
      qc.invalidateQueries();
      onSuccess?.(data);
    },
    onError: (e) => toast.error(errMsg(e)),
  });
}
export const useApply = () => useAction(applicationsApi.apply, { success: 'Application submitted' });
