
import { type RouteObject } from 'react-router-dom';

import { ADMIN_ROLES } from '@/config/access.ts';
import EmployeeLayout from '@/components/layouts/EmployeeLayout';

import EmployeeDashboardPage from '@/domain/employee-portal/dashboard/page/DashboardPage';
import EmployeeAttendancePage from '@/domain/employee-portal/attendance/page/AttendancePage';
import EmployeeLeavePage from '@/domain/employee-portal/leave/page/LeavePage';
import OnboardingPage from '@/domain/employee-portal/onboarding/page/OnboardingPage';
import EmployeeRecordGate from '@/domain/employee-portal/onboarding/components/EmployeeRecordGate';
import ProtectedRoutes from './ProtectedRoutes.tsx';

const EmployeeRoutes: RouteObject[] = [
    {
        path: '/employee/onboarding',
        element: <ProtectedRoutes allowedRoles={ADMIN_ROLES} />,
        children: [{ index: true, element: <OnboardingPage /> }]
    },
    {
        path: '/employee',
        element: <ProtectedRoutes allowedRoles={['employee', ...ADMIN_ROLES]} />,
        children: [
            {
                element: <EmployeeRecordGate><EmployeeLayout /></EmployeeRecordGate>,
                children: [
                    {
                        path: 'dashboard',
                        element: <EmployeeDashboardPage />
                    },
                    {
                        path: 'leave',
                        element: <EmployeeLeavePage />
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
