import {type RouteObject } from 'react-router-dom'
import LoginPage from '@/domain/landing/auth/login/LoginPage.tsx';

const LoginRoutes: RouteObject[] = [
    {
        path: '/login',
        element: <LoginPage />,
    }
];

export default LoginRoutes;