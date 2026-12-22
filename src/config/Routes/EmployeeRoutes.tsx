
import { type RouteObject } from 'react-router-dom';

import EmployeeLayout from '@/components/layouts/EmployeeLayout';

import EmployeeDashboardPage from '@/domain/employee-portal/dashboard/page/DashboardPage';
import EmployeeAttendancePage from '@/domain/employee-portal/attendance/page/AttendancePage';
import ProtectedRoutes from './ProtectedRoutes.tsx';

const EmployeeRoutes: RouteObject[] = [
    {
        path: '/employee',
        element: <ProtectedRoutes allowedRoles={['employee']} />,
        children: [
            {
                element: <EmployeeLayout />,
                children: [
                    {
                        path: 'dashboard',
                        element: <EmployeeDashboardPage />
                    },
                    {
                        path: 'attendance',
                        element: <EmployeeAttendancePage />
                    }
                ]
            }
        ]
    }
];

export default EmployeeRoutes;
