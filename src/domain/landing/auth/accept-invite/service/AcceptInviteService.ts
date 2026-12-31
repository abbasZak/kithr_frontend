import api from '@/services/api.ts';
import type { EmployeeDetails } from '@/config/globalTypes/EmployeeDetails.ts';
import type { LoginResponse } from '../../login/type/LoginType.ts';
import type { Invite } from '../types/invite.ts';

export const getInvite = async (token: string): Promise<Invite> => {
  const response = await api.post<{ data: Invite }>('/auth/invite', { token });
  return response.data.data;
};

export const acceptInvite = async (
  token: string,
  password: string,
  details: EmployeeDetails
): Promise<LoginResponse> => {
  const response = await api.post<LoginResponse>('/auth/accept-invite', {
    token,
    password,
    details,
  });
  return response.data;
};
