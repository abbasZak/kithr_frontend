import type { UserRole } from '@/config/globalTypes/KithrType';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  message: string;
  token: string;
  id: number;
  user: {
    name: string;
    role: UserRole;
  };
}
