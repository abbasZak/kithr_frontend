import { Routes, Route } from 'react-router-dom';

import DashboardPage from '@/domain/admin-portal/dashboard/page/DashboardPage';
import DepartmentPage from '@/domain/admin-portal/department/page/DepartmentPage';
import AdminAttendancePage from '@/domain/admin-portal/attendance/page/AttendancePage';

const AdminRoutes = () => {
  return (
    <Routes>
      <Route path="/admin/dashboard" element={<DashboardPage />} />
      <Route path="/admin/departments" element={<DepartmentPage />} />
      <Route path="/admin/attendance" element={<AdminAttendancePage />} />
    </Routes>
  );
};

export default AdminRoutes;