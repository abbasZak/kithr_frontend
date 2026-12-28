
import { type RouteObject } from 'react-router-dom';

import AdminLayout from '@/components/layouts/AdminLayout';

import DashboardPage from '@/domain/admin-portal/dashboard/page/DashboardPage';
import EmployeePage from '@/domain/admin-portal/employees/page/EmployeePage';
import DepartmentPage from '@/domain/admin-portal/department/page/DepartmentPage';
import AdminAttendancePage from '@/domain/admin-portal/attendance/page/AttendancePage';
import LeavePage from '@/domain/admin-portal/leave/page/LeavePage';
import ProtectedRoutes from './ProtectedRoutes.tsx';

const AdminRoutes: RouteObject[] = [
    {
        path: '/admin',
        element: (
            <ProtectedRoutes allowedRoles={['organization_admin', 'admin', 'hr']} />
        ),
        children: [
            {
                element: <AdminLayout />,
                children: [
                    {
                        path: 'dashboard',
                        element: <DashboardPage />
                    },
                    {
                        path: 'employees',
                        element: <EmployeePage />
                    },
                    {
                        path: 'departments',
                        element: <DepartmentPage />
                    },
                    {
                        path: 'attendance',
                        element: <AdminAttendancePage />
                    },
                    {
                        path: 'leave',
                        element: <LeavePage />
                    }
                ]
            }
        ]
    }
];

export default AdminRoutes;
