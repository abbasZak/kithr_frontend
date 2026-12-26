import api from '@/services/api.ts';
import type { DashboardStatResponse, AttendanceResponse } from '../types/AttendanceType.ts';

export const getDashboardStats = async (): Promise<DashboardStatResponse> => {
    const response = await api.get<DashboardStatResponse>('/dashboard/stats');
    return response.data;
}

export const getAttendanceData = async (date: string): Promise<AttendanceResponse> => {
    const response = await api.get<AttendanceResponse>('/attendances', { params: { date } });
    return response.data;
}
