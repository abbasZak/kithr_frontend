import api from '@/services/api.ts';
import type { LeaveRequest } from '../../../admin-portal/leave/types/leave';
import type { LeaveBalance, LeaveRequestInput } from '../types/leave';

export const getMyLeaveBalances = async (year: string): Promise<LeaveBalance[]> => {
  const response = await api.get<{ data: LeaveBalance[] }>('/me/leave-balances', { params: { year } });
  return response.data.data;
};

export const getMyLeaveRequests = async (): Promise<LeaveRequest[]> => {
  const response = await api.get<{ data: LeaveRequest[] }>('/me/leave-requests');
  return response.data.data;
};

export const createMyLeaveRequest = async (input: LeaveRequestInput) => {
  await api.post('/me/leave-requests', input);
};

export const cancelMyLeaveRequest = async (id: number) => {
  await api.patch(`/me/leave-requests/${id}/cancel`);
};
