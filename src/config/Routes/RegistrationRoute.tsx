import { type RouteObject } from 'react-router-dom';
import RegistrationPage from '@/domain/landing/auth/RegistrationPage/RegistrationPage';

const RegistrationRoute: RouteObject[] = [
    {
        path: '/registration',
        element: <RegistrationPage />
    },
];

export default RegistrationRoute;