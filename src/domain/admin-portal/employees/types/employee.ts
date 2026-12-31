import type { EmployeeDetails } from '@/config/globalTypes/EmployeeDetails';

export type EmployeeStatus =
  | 'Invited'
  | 'Onboarding'
  | 'Probation'
  | 'Active'
  | 'Inactive'
  | 'Exited';

export type StatusFilter = EmployeeStatus | 'all';

export interface Employee {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  status: EmployeeStatus;
  departmentId: number | null;
  departmentName: string | null;
  createdAt: string;
}

/* Details stay null until the employee has finished onboarding. */
export type EmployeeProfile = Employee & {
  [Field in keyof EmployeeDetails]: string | null;
};

export interface EmployeeInput {
  name: string;
  email: string;
  phone: string;
  departmentId: number;
  /* Left out when adding someone, or while they are still invited. */
  status?: EmployeeStatus;
}

export interface EmployeePageResult {
  data: Employee[];
  /* How many match the search in each status, whichever one is showing. */
  statusCounts: Record<EmployeeStatus, number>;
  pagination: {
    total: number;
    totalPages: number;
    currentPage: number;
    limit: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}
