import api from '@/services/api.ts';
import type { MyAttendance } from '../types/attendance';

export const getMyAttendance = async (month: string): Promise<MyAttendance[]> => {
  const response = await api.get<{ data: MyAttendance[] }>('/me/attendance', { params: { month } });
  return response.data.data;
};

export const checkIn = async () => {
  await api.post('/me/attendance/check-in');
};

export const checkOut = async () => {
  await api.post('/me/attendance/check-out');
};
