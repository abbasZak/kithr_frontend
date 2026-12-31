import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { canOpenPage, getAdminHome } from '@/config/access.ts';
import useAuth from '@/hooks/useAuth.ts';

/* Sends people whose role doesn't include this page to one they can open. */
function AdminPage({ path, children }: { path: string; children: ReactNode }) {
  const { user } = useAuth();

  return canOpenPage(user, path)
    ? children
    : <Navigate to={getAdminHome(user) ?? '/employee/dashboard'} replace />;
}

export default AdminPage;
