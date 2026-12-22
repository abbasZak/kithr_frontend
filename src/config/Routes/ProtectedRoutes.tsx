import { Navigate, Outlet } from 'react-router-dom';
import type { UserRole } from '@/config/globalTypes/KithrType';
import useAuth from '@/hooks/useAuth.ts';

interface ProtectedRoutesProps {
    allowedRoles?: UserRole[];
}

const ProtectedRoutes = ({ allowedRoles }: ProtectedRoutesProps) => {
    const { user, isAuthenticated } = useAuth();

    if (!isAuthenticated || !user) {
        return <Navigate to='/login' replace />
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        const homePath = user.role === 'employee'
            ? '/employee/dashboard'
            : '/admin/dashboard';

        return <Navigate to={homePath} replace />
    }

    return <Outlet />
}

export default ProtectedRoutes;