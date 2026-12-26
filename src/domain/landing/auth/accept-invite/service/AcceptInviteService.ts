import api from '@/services/api.ts';
import type { LoginResponse } from '../../login/type/LoginType.ts';

export const acceptInvite = async (
  token: string,
  password: string
): Promise<LoginResponse> => {
  const response = await api.post<LoginResponse>('/auth/accept-invite', {
    token,
    password,
  });
  return response.data;
};
