export interface Employee {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  departmentId: number | null;
  departmentName: string | null;
  createdAt: string;
}

export interface EmployeeInput {
  name: string;
  email: string;
  phone: string;
  departmentId: number;
}

export interface EmployeePageResult {
  data: Employee[];
  pagination: {
    total: number;
    totalPages: number;
    currentPage: number;
    limit: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}
