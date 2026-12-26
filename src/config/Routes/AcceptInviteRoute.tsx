import { type RouteObject } from 'react-router-dom';
import AcceptInvitePage from '@/domain/landing/auth/accept-invite/AcceptInvitePage';

// This path is used in the invite email (backend: employee-invite.js).
const AcceptInviteRoute: RouteObject[] = [
    {
        path: '/verify-email',
        element: <AcceptInvitePage />
    },
];

export default AcceptInviteRoute;
