import type { Attendance } from '../../../admin-portal/attendance/types/AttendanceType';

export interface MyAttendance extends Attendance {
  id: number;
  /* The day of the check-in, as YYYY-MM-DD */
  date: string;
}
