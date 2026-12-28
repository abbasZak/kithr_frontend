import api from '@/services/api.ts';
import type {
  LeaveRequest,
  LeaveReviewInput,
  LeaveType,
  LeaveTypeInput,
} from '../types/leave';

export const getLeaveRequests = async (): Promise<LeaveRequest[]> => {
  const response = await api.get<{ data: LeaveRequest[] }>('/leave/leave-requests');
  return response.data.data;
};

export const reviewLeaveRequest = async (
  id: number,
  review: LeaveReviewInput
): Promise<LeaveRequest> => {
  const response = await api.patch<{ data: LeaveRequest }>(`/leave/leave-requests/${id}`, review);
  return response.data.data;
};

export const getLeaveTypes = async (): Promise<LeaveType[]> => {
  const response = await api.get<{ data: LeaveType[] }>('/leave/leave-type');
  return response.data.data;
};

export const createLeaveType = async (input: LeaveTypeInput): Promise<LeaveType> => {
  const response = await api.post<{ data: LeaveType }>('/leave/leave-type', input);
  return response.data.data;
};
