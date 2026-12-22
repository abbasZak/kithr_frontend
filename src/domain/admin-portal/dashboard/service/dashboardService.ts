import api from '@/services/api.ts';
import type { DashboardStatResponse, RecentAttendanceResponse, RecentActivitiesResponse } from '../types/dashboard.ts';

export const getDashboardStats = async (): Promise<DashboardStatResponse> => {
    const response = await api.get<DashboardStatResponse>('/dashboard/stats');
    return response.data;
}

export const getRecentCheckIns = async (): Promise<RecentAttendanceResponse> => {
    const response = await api.get<RecentAttendanceResponse>('/dashboard/attendance/today');
    return response.data;
}

export const getRecentActivities = async (): Promise<RecentActivitiesResponse> => {
    const response = await api.get<RecentActivitiesResponse>('dashboard/recent-activities');
    return response.data;
}