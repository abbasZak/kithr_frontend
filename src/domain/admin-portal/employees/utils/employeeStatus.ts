import type { EmployeeStatus } from '../types/employee';

/* In the order someone moves through them. */
export const employeeStatuses: EmployeeStatus[] = [
  'Invited',
  'Onboarding',
  'Probation',
  'Active',
  'Inactive',
  'Exited',
];

/* Invited is only ever set by sending an invitation. */
export const assignableStatuses = employeeStatuses.filter((status) => status !== 'Invited');
