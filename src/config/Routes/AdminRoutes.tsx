
import { type RouteObject } from 'react-router-dom';

import AdminLayout from '@/components/layouts/AdminLayout';

import DashboardPage from '@/domain/admin-portal/dashboard/page/DashboardPage';
import EmployeePage from '@/domain/admin-portal/employees/page/EmployeePage';
import DepartmentPage from '@/domain/admin-portal/department/page/DepartmentPage';
import AdminAttendancePage from '@/domain/admin-portal/attendance/page/AttendancePage';
import LeavePage from '@/domain/admin-portal/leave/page/LeavePage';
import RolesPage from '@/domain/admin-portal/roles/page/RolesPage';
import AdminPage from './AdminPage.tsx';
import ProtectedRoutes from './ProtectedRoutes.tsx';

const AdminRoutes: RouteObject[] = [
    {
        path: '/admin',
        // Each page checks who can open it, because an employee's role may allow only some
        element: <ProtectedRoutes />,
        children: [
            {
                element: <AdminLayout />,
                children: [
                    {
                        path: 'dashboard',
                        element: <AdminPage path="/admin/dashboard"><DashboardPage /></AdminPage>
                    },
                    {
                        path: 'employees',
                        element: <AdminPage path="/admin/employees"><EmployeePage /></AdminPage>
                    },
                    {
                        path: 'departments',
                        element: <AdminPage path="/admin/departments"><DepartmentPage /></AdminPage>
                    },
                    {
                        path: 'attendance',
                        element: <AdminPage path="/admin/attendance"><AdminAttendancePage /></AdminPage>
                    },
                    {
                        path: 'leave',
                        element: <AdminPage path="/admin/leave"><LeavePage /></AdminPage>
                    },
                    {
                        path: 'roles',
                        element: <AdminPage path="/admin/roles"><RolesPage /></AdminPage>
                    }
                ]
            }
        ]
    }
];

export default AdminRoutes;
