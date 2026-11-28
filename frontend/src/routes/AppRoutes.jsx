import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { GuestRoute, ProtectedRoute, RoleRoute } from './guards';
import PublicLayout from '../layouts/PublicLayout';
import AuthLayout from '../layouts/AuthLayout';
import DashboardLayout from '../layouts/DashboardLayout';
import { PageLoader } from '../components/ui';

// Code splitting: each page is downloaded only when it is first visited
const Home = lazy(() => import('../pages/Home/Home'));
const Login = lazy(() => import('../pages/Auth/Login'));
const Register = lazy(() => import('../pages/Auth/Register'));
const Dashboard = lazy(() => import('../pages/Dashboard/Dashboard'));
const Notifications = lazy(() => import('../pages/Common/Notifications'));
const Profile = lazy(() => import('../pages/Common/Profile'));
const NotFound = lazy(() => import('../pages/Common/NotFound'));
const Jobs = lazy(() => import('../pages/Student/Jobs'));
const JobDetails = lazy(() => import('../pages/Student/JobDetails'));
const MyApplications = lazy(() => import('../pages/Student/MyApplications'));
const MyTimesheets = lazy(() => import('../pages/Student/MyTimesheets'));
const MyEarnings = lazy(() => import('../pages/Student/MyEarnings'));
const PostJob = lazy(() => import('../pages/Employer/PostJob'));
const ManageJobs = lazy(() => import('../pages/Employer/ManageJobs'));
const Applicants = lazy(() => import('../pages/Employer/Applicants'));
const Workers = lazy(() => import('../pages/Employer/Workers'));
const Timesheets = lazy(() => import('../pages/Supervisor/Timesheets'));
const Users = lazy(() => import('../pages/Admin/Users'));
const Departments = lazy(() => import('../pages/Admin/Departments'));
const AdminJobs = lazy(() => import('../pages/Admin/AdminJobs'));
const AdminReports = lazy(() => import('../pages/Admin/AdminReports'));

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* public site */}
        <Route element={<PublicLayout />}><Route index element={<Home />} /></Route>

        {/* login / register share the animated AuthLayout; logged-in users are sent to the dashboard */}
        <Route element={<GuestRoute />}>
          <Route element={<AuthLayout />}>
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
          </Route>
        </Route>

        {/* everything below needs a valid JWT; RoleRoute narrows it to specific roles */}
        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="profile" element={<Profile />} />

            <Route element={<RoleRoute roles={['student']} />}>
              <Route path="jobs" element={<Jobs />} />
              <Route path="jobs/:id" element={<JobDetails />} />
              <Route path="applications" element={<MyApplications />} />
              <Route path="timesheets" element={<MyTimesheets />} />
              <Route path="earnings" element={<MyEarnings />} />
            </Route>
            <Route element={<RoleRoute roles={['employer']} />}>
              <Route path="post-job" element={<PostJob />} />
              <Route path="post-job/:id" element={<PostJob />} />
              <Route path="manage-jobs" element={<ManageJobs />} />
              <Route path="applicants" element={<Applicants />} />
            </Route>
            <Route element={<RoleRoute roles={['employer', 'supervisor']} />}>
              <Route path="workers" element={<Workers />} />
              <Route path="reports" element={<Timesheets readonly />} />
            </Route>
            <Route element={<RoleRoute roles={['supervisor']} />}><Route path="approvals" element={<Timesheets />} /></Route>
            <Route element={<RoleRoute roles={['admin']} />}>
              <Route path="users" element={<Users />} />
              <Route path="departments" element={<Departments />} />
              <Route path="admin-jobs" element={<AdminJobs />} />
              <Route path="admin-reports" element={<AdminReports />} />
            </Route>
          </Route>
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}
