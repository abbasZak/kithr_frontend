
import { useRoutes } from 'react-router-dom';

import AdminRoutes from './AdminRoutes';
import EmployeeRoutes from './EmployeeRoutes';
import RegistrationRoute from './RegistrationRoute';
import LoginRoutes from './LoginRoutes.tsx';

const AppRoute = () => {

    const routes = useRoutes([
        ...RegistrationRoute,
        ...AdminRoutes,
        ...EmployeeRoutes,
        ...LoginRoutes
    ]);

    return routes;
};

export default AppRoute;
