// Every API call lives here, grouped by feature. Components never call axios directly.
import api from './api';

const get = (url, params) => api.get(url, { params }).then((r) => r.data);
const post = (url, body) => api.post(url, body).then((r) => r.data);
const put = (url, body) => api.put(url, body).then((r) => r.data);
const del = (url) => api.delete(url).then((r) => r.data);

export const authApi = {
  login: (b) => post('/auth/login', b),
  register: (b) => post('/auth/register', b),
  me: () => get('/auth/me'),
  updateProfile: (b) => put('/auth/profile', b),
  changePassword: (b) => put('/auth/password', b),
};
export const jobsApi = {
  list: (params) => get('/jobs', params),
  mine: () => get('/jobs/mine'),
  one: (id) => get(`/jobs/${id}`),
  create: (b) => post('/jobs', b),
  update: ({ id, ...b }) => put(`/jobs/${id}`, b),
};
export const applicationsApi = {
  mine: () => get('/applications/mine'),
  received: () => get('/applications/received'),
  apply: (jobId) => post('/applications', { jobId }),
  setStatus: ({ id, ...b }) => put(`/applications/${id}`, b),
  withdraw: (id) => del(`/applications/${id}`),
  workers: () => get('/workers'),
};
export const timesheetsApi = {
  mine: () => get('/timesheets/mine'),
  review: () => get('/timesheets/review'),
  submit: (b) => post('/timesheets', b),
  decide: ({ id, ...b }) => put(`/timesheets/${id}/review`, b),
  earnings: () => get('/earnings'),
};
export const adminApi = {
  users: () => get('/admin/users'),
  addUser: (b) => post('/admin/users', b),
  setStatus: ({ id, accountStatus }) => put(`/admin/users/${id}`, { accountStatus }),
  resetPassword: ({ id, password }) => put(`/admin/users/${id}/password`, { password }),
  departments: () => get('/admin/departments'),
  addDepartment: (b) => post('/departments', b),
  updateDepartment: ({ id, ...b }) => put(`/departments/${id}`, b),
  reports: () => get('/admin/reports'),
  supervisors: () => get('/users/supervisors'),
};
export const commonApi = {
  stats: () => get('/stats'),
  publicStats: () => get('/public/stats'),
  departments: () => get('/departments'),
  notifications: () => get('/notifications'),
  markAllRead: () => put('/notifications/read'),
  eventTicket: () => post('/events/ticket'),
};
