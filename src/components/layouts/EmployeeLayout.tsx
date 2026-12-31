import { CalendarCheck, CalendarDays, LayoutDashboard } from 'lucide-react';
import Sidebar, { type NavGroup } from '@/domain/admin-portal/roots/components/sidebar.tsx';
import Navbar from '@/domain/admin-portal/roots/components/Navbar.tsx';
import AppShell from './AppShell.tsx';

const employeeNavGroups: NavGroup[] = [
  {
    items: [
      { label: 'Dashboard', to: '/employee/dashboard', icon: LayoutDashboard },
      { label: 'Leave', to: '/employee/leave', icon: CalendarDays },
      { label: 'Attendance', to: '/employee/attendance', icon: CalendarCheck },
    ],
  },
];

function EmployeeLayout() {
  return (
    <AppShell
      sidebar={<Sidebar navGroups={employeeNavGroups} roleLabel="Employee" />}
      navbar={<Navbar viewLabel="Employee" />}
      widthClass="max-w-[1200px]"
    />
  );
}

export default EmployeeLayout;
