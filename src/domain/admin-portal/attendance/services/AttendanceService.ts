import api from '@/services/api.ts';
import type { DashboardStatResponse } from '../types/AttendanceType.ts';

export const getDashboardStats = async (): Promise<DashboardStatResponse> => {
    const response = await api.get<DashboardStatResponse>('/dashboard/stats');
    return response.data;
}
