import axios from 'axios';
import api from '@/services/api.ts';
import type {
  EmployeeInput,
  EmployeePageResult,
  EmployeeProfile,
  StatusFilter,
} from '../types/employee';

const PAGE_SIZE = 10;

export const getEmployees = async (
  search: string,
  status: StatusFilter,
  page: number
): Promise<EmployeePageResult> => {
  const response = await api.get<EmployeePageResult>('/employees', {
    params: { search, status: status === 'all' ? undefined : status, page, limit: PAGE_SIZE },
  });

  return response.data;
};

export const getEmployee = async (id: number): Promise<EmployeeProfile> => {
  const response = await api.get<{ data: EmployeeProfile }>(`/employees/${id}`);

  return response.data.data;
};

export const createEmployee = async ({ departmentId, ...employee }: EmployeeInput) => {
  await api.post('/employees', { ...employee, department_id: departmentId });
};

export const updateEmployee = async (id: number, employee: EmployeeInput) => {
  await api.patch(`/employees/${id}`, employee);
};

export const deleteEmployee = async (id: number) => {
  await api.delete(`/employees/${id}`);
};

export const getErrorMessage = (error: unknown, fallback: string): string =>
  axios.isAxiosError<{ message?: string }>(error)
    ? error.response?.data?.message ?? fallback
    : fallback;
