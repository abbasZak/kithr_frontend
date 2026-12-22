import { Outlet } from 'react-router-dom';
import Sidebar from '@/domain/admin-portal/roots/components/sidebar.tsx';

function EmployeeLayout() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="min-w-0 flex-1 bg-[#F8FAFC] p-8">
        <Outlet />
      </main>
    </div>
  );
}

export default EmployeeLayout;