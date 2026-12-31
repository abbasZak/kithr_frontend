import type { DayRange } from '../../../admin-portal/attendance/utils/attendanceDay';
import {
  getArrival,
  getDayRange,
  getWorkedMinutes,
} from '../../../admin-portal/attendance/utils/attendanceDay';
import { parseDate } from '../../../admin-portal/leave/utils/leaveFormat';
import type { MyAttendance } from '../types/attendance';

/* Months are YYYY-MM strings, so they can be compared with < and >. */
export const addMonths = (month: string, count: number) => {
  const [year, number] = month.split('-').map(Number);
  const date = new Date(year, number - 1 + count, 1);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
};

export const formatMonth = (month: string) =>
  parseDate(`${month}-01`).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

/* The same hours for every row, so the bars can be compared. Only today's can still be running. */
export const getMonthRange = (records: MyAttendance[], today: string): DayRange => {
  const past = getDayRange(records.filter((record) => record.date !== today), false);
  const current = getDayRange(records.filter((record) => record.date === today), true);
  return { start: Math.min(past.start, current.start), end: Math.max(past.end, current.end) };
};

export const summarizeMonth = (records: MyAttendance[], today: string) => ({
  days: new Set(records.map((record) => record.date)).size,
  onTime: records.filter((record) => getArrival(record) === 'on-time').length,
  late: records.filter((record) => getArrival(record) === 'late').length,
  minutes: records.reduce(
    (total, record) => total + (getWorkedMinutes(record, record.date === today) ?? 0),
    0
  ),
});
