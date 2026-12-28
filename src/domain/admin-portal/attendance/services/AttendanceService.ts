import api from '@/services/api.ts';
import type { AttendanceResponse } from '../types/AttendanceType.ts';

export const getAttendanceData = async (date: string): Promise<AttendanceResponse> => {
    const response = await api.get<AttendanceResponse>('/attendances', { params: { date } });
    return response.data;
}
