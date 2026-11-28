import { useAuth } from '../../context/AuthContext';
import StudentDashboard from './StudentDashboard';
import EmployerDashboard from './EmployerDashboard';
import SupervisorDashboard from './SupervisorDashboard';
import AdminDashboard from './AdminDashboard';

// One route, four dashboards: conditional rendering by role
const BY_ROLE = { student: StudentDashboard, employer: EmployerDashboard, supervisor: SupervisorDashboard, admin: AdminDashboard };
export default function Dashboard() {
  const { user } = useAuth();
  const View = BY_ROLE[user.role];
  return <View user={user} />;
}
