
import { useRoutes } from 'react-router-dom';

import HomeRoute from './HomeRoute';
import AdminRoutes from './AdminRoutes';
import EmployeeRoutes from './EmployeeRoutes';
import RegistrationRoute from './RegistrationRoute';
import LoginRoutes from './LoginRoutes.tsx';
import AcceptInviteRoute from './AcceptInviteRoute.tsx';

const AppRoute = () => {

    const routes = useRoutes([
        ...HomeRoute,
        ...RegistrationRoute,
        ...AdminRoutes,
        ...EmployeeRoutes,
        ...LoginRoutes,
        ...AcceptInviteRoute
    ]);

    return routes;
};

export default AppRoute;
