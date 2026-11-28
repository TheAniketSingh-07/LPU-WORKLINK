import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { PageLoader } from '../components/ui';

// Layout routes: they render <Outlet /> (the child page) only when the rule passes
export function ProtectedRoute() {
  const { user, ready } = useAuth();
  const location = useLocation();
  if (!ready) return <PageLoader />;
  return user ? <Outlet /> : <Navigate to="/login" state={{ from: location.pathname }} replace />;
}
export function GuestRoute() {
  const { user, ready } = useAuth();
  if (!ready) return <PageLoader />;
  return user ? <Navigate to="/dashboard" replace /> : <Outlet />;
}
export function RoleRoute({ roles }) {
  const { user } = useAuth();
  return roles.includes(user.role) ? <Outlet /> : <Navigate to="/dashboard" replace />;
}
