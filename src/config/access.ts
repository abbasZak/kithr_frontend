import type { User, UserRole } from '@/config/globalTypes/KithrType';

/* These can open the whole admin portal. The API checks the same things on every request. */
export const ADMIN_ROLES: UserRole[] = ['organization_admin', 'admin', 'hr'];

const isAdmin = (user: User) => ADMIN_ROLES.includes(user.role);

/* What an assigned role must allow, at least one of these, to open each page. */
const pagePermissions = {
  '/admin/dashboard': ['dashboard.view'],
  '/admin/employees': ['employees.view'],
  '/admin/departments': ['department.view'],
  '/admin/attendance': ['attendance.view'],
  '/admin/leave': ['leaveRequest.view', 'leaveType.create'],
};

export const can = (user: User | null, permission: string): boolean =>
  user !== null && (isAdmin(user) || Boolean(user.permissions?.includes(permission)));

export const canOpenPage = (user: User | null, path: string): boolean => {
  if (!user) return false;
  // Only the organization admin decides who has access
  if (path === '/admin/roles') return user.role === 'organization_admin';
  if (isAdmin(user)) return true;

  const needed = pagePermissions[path as keyof typeof pagePermissions] ?? [];
  return needed.some((permission) => can(user, permission));
};

/* The first admin page this person can open, or null if they only have the employee portal. */
export const getAdminHome = (user: User | null): string | null =>
  Object.keys(pagePermissions).find((path) => canOpenPage(user, path)) ?? null;

export const getRoleLabel = (user: User | null): string => {
  if (user?.role === 'hr') return 'HR';
  if (user?.role === 'employee') return user.roles?.join(', ') || 'Employee';
  return 'Administrator';
};
