import { Routes, Route } from 'react-router-dom';

import EmployeeDashboardPage from '@/domain/employee-portal/dashboard/page/DashboardPage';
import EmployeeAttendancePage from '@/domain/employee-portal/attendance/page/AttendancePage';

const EmployeeRoutes = () => {
  return (
    <Routes>
      <Route path="/employee/dashboard" element={<EmployeeDashboardPage />} />
      <Route path="/employee/attendance" element={<EmployeeAttendancePage />} />
    </Routes>
  );
};

export default EmployeeRoutes;