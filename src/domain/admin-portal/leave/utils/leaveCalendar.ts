import type { LeaveRequest, LeaveType } from '../types/leave';
import { parseDate } from './leaveFormat';

/* Calendar days are YYYY-MM-DD strings, so they can be compared with < and >. */
const toDay = (date: Date) => {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
};

export const getToday = () => toDay(new Date());

export const addDays = (day: string, count: number) => {
  const date = parseDate(day);
  date.setDate(date.getDate() + count);
  return toDay(date);
};

export const isWeekend = (day: string) => [0, 6].includes(parseDate(day).getDay());

export const overlaps = (request: LeaveRequest, start: string, end: string) =>
  request.start_date <= end && request.end_date >= start;

/* Colleagues with approved leave during the request. */
export const findAlsoAway = (request: LeaveRequest, requests: LeaveRequest[]) =>
  requests.filter(
    (other) =>
      other.status === 'approved' &&
      other.employee_id !== request.employee_id &&
      overlaps(other, request.start_date, request.end_date)
  );

/* Approved days of the same leave type, counted by the year the leave starts in. */
export const getAllowance = (
  request: LeaveRequest,
  requests: LeaveRequest[],
  leaveTypes: LeaveType[]
) => {
  const allowed = leaveTypes.find((type) => type.id === request.leave_type_id)?.days_allowed;
  if (!allowed) return null;

  const year = request.start_date.slice(0, 4);
  const used = requests
    .filter(
      (other) =>
        other.id !== request.id &&
        other.status === 'approved' &&
        other.employee_id === request.employee_id &&
        other.leave_type_id === request.leave_type_id &&
        other.start_date.startsWith(year)
    )
    .reduce((total, other) => total + other.total_days, 0);

  return { allowed, used, year, remaining: allowed - used - request.total_days };
};
