import { useApiData } from '../../shared/hooks/useApiData';
import { getMyAttendance } from '../service/attendanceService';

export const useMyAttendance = (month: string) =>
  useApiData(getMyAttendance, month, 'Unable to load your attendance. Please try again.');
