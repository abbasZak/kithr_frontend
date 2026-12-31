import {
  Building2,
  CalendarCheck,
  CalendarDays,
  KeyRound,
  LayoutDashboard,
  Users,
  type LucideIcon,
} from 'lucide-react';
import type { Permission } from '../types/role';

export interface PermissionArea {
  label: string;
  icon: LucideIcon;
  permissions: Permission[];
}

/* How to show the part before the dot in a permission's name. */
const areaStyles: Record<string, { label: string; icon: LucideIcon }> = {
  dashboard: { label: 'Dashboard', icon: LayoutDashboard },
  employees: { label: 'Employees', icon: Users },
  department: { label: 'Departments', icon: Building2 },
  attendance: { label: 'Attendance', icon: CalendarCheck },
  leaveRequest: { label: 'Leave', icon: CalendarDays },
  leaveType: { label: 'Leave', icon: CalendarDays },
};

/* Permissions grouped by the part of the admin portal they belong to. New ones added to
   the database still show up, under their own name. */
export const groupByArea = (permissions: Permission[]): PermissionArea[] => {
  const areas = new Map<string, PermissionArea>();

  // Viewing first, because the others build on it
  const viewFirst = permissions.toSorted(
    (a, b) => Number(b.name.endsWith('.view')) - Number(a.name.endsWith('.view'))
  );

  viewFirst.forEach((permission) => {
    const prefix = permission.name.split('.')[0];
    const { label, icon } = areaStyles[prefix] ?? { label: prefix, icon: KeyRound };
    const area = areas.get(label) ?? { label, icon, permissions: [] };
    area.permissions.push(permission);
    areas.set(label, area);
  });

  return [...areas.values()];
};

export const describeAccess = (area: PermissionArea, granted: string[]) => {
  const allowed = area.permissions.filter(({ name }) => granted.includes(name));

  if (allowed.length === 0) return 'No access';
  if (allowed.length === area.permissions.length) return 'Full access';
  if (allowed.length === 1 && allowed[0].name.endsWith('.view')) return 'View only';
  return `${allowed.length} of ${area.permissions.length}`;
};
