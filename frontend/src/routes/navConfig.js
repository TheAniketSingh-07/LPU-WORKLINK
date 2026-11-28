import { Bell, Briefcase, Building2, CheckSquare, ClipboardList, Clock, FileText, LayoutDashboard, PlusCircle, Search, Settings, Shield, User, Users, Wallet } from 'lucide-react';

const dash = { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard };
const notes = { to: '/notifications', label: 'Notifications', icon: Bell };
const profile = { to: '/profile', label: 'Profile', icon: User };

// Sidebar menu for each role
export const NAV = {
  student: [dash, { to: '/jobs', label: 'Find Jobs', icon: Search }, { to: '/applications', label: 'My Applications', icon: FileText }, { to: '/timesheets', label: 'My Timesheets', icon: Clock }, { to: '/earnings', label: 'My Earnings', icon: Wallet }, notes, profile],
  employer: [dash, { to: '/post-job', label: 'Post a Job', icon: PlusCircle }, { to: '/manage-jobs', label: 'Manage Jobs', icon: Briefcase }, { to: '/applicants', label: 'Applications', icon: FileText }, { to: '/workers', label: 'Assigned Students', icon: Users }, { to: '/reports', label: 'Reports', icon: ClipboardList }, notes, profile],
  supervisor: [dash, { to: '/workers', label: 'Assigned Students', icon: Users }, { to: '/approvals', label: 'Timesheet Approvals', icon: CheckSquare }, { to: '/reports', label: 'Work Reports', icon: ClipboardList }, notes, profile],
  admin: [dash, { to: '/users', label: 'Users', icon: Users }, { to: '/departments', label: 'Departments', icon: Building2 }, { to: '/admin-jobs', label: 'Jobs', icon: Briefcase }, { to: '/admin-reports', label: 'Reports', icon: Shield }, notes, { to: '/profile', label: 'Settings', icon: Settings }],
};
