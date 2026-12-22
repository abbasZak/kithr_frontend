import api from '@/services/api.ts';
import type { Department } from '@/config/globalTypes/KithrType';

export interface EmployeeOption {
  id: number;
  name: string;
  email: string;
}

export interface CreateDepartmentInput {
  name: string;
  description: string;
  status: Department['status'];
  manager_id: number | null;
}

interface DepartmentApiRecord {
  id: number;
  name: string;
  description: string | null;
  status: Department['status'];
  manager_id: number | null;
  manager: string | null;
  employee_number: number | string;
}

interface DepartmentListResponse {
  department: DepartmentApiRecord[];
}

interface EmployeeSearchResponse {
  data: EmployeeOption[];
}

interface CreateDepartmentResponse {
  department: {
    id: number;
    name: string;
  };
}

export const getDepartments = async (): Promise<Department[]> => {
  const response = await api.get<DepartmentListResponse>('/departments');

  return response.data.department.map((department) => ({
    id: department.id,
    name: department.name,
    description: department.description ?? '',
    manager: department.manager ?? 'Not assigned',
    manager_id: department.manager_id,
    employees: Number(department.employee_number),
    status: department.status,
  }));
};

export const searchEmployees = async (search: string): Promise<EmployeeOption[]> => {
  const response = await api.get<EmployeeSearchResponse>('/employees', {
    params: { search, limit: 8, page: 1 },
  });

  return response.data.data;
};

export const createDepartment = async (
  input: CreateDepartmentInput
): Promise<Pick<Department, 'id' | 'name' | 'description' | 'manager_id' | 'status'>> => {
  const response = await api.post<CreateDepartmentResponse>('/departments', input);

  return {
    ...input,
    ...response.data.department,
  };
};
