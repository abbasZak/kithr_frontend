import { type RouteObject } from 'react-router-dom';
import HomePage from '@/domain/landing/home/page/HomePage';

const HomeRoute: RouteObject[] = [
    {
        path: '/',
        element: <HomePage />
    }
];

export default HomeRoute;
