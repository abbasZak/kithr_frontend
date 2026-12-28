import type { Arrival, Attendance } from '../types/AttendanceType.ts';

/* Minutes after midnight. Matches the 9:00 cut-off the backend uses for "Late". */
export const WORK_START = 9 * 60;

export const arrivalLabels: Record<Arrival, string> = {
  'on-time': 'On time',
  late: 'Late',
  absent: 'Absent',
};

export const toMinutes = (value: string) => {
  const date = new Date(value);
  return date.getHours() * 60 + date.getMinutes() + date.getSeconds() / 60;
};

export const getArrival = (record: Attendance): Arrival => {
  if (!record.check_in) return 'absent';
  // "Checked Out" hides whether they arrived late, so go by the check-in time
  return record.status === 'Late' || toMinutes(record.check_in) > WORK_START ? 'late' : 'on-time';
};

export const getMinutesLate = (record: Attendance) =>
  record.check_in ? Math.max(0, Math.floor(toMinutes(record.check_in) - WORK_START)) : 0;

/* When the working time ends: check-out, or now for someone still in today. */
export const getEndMinutes = (record: Attendance, isToday: boolean) => {
  if (record.check_out) return toMinutes(record.check_out);
  return record.check_in && isToday ? toMinutes(new Date().toISOString()) : null;
};

export const getWorkedMinutes = (record: Attendance, isToday: boolean) => {
  const end = getEndMinutes(record, isToday);
  return record.check_in && end !== null ? Math.max(0, end - toMinutes(record.check_in)) : null;
};

export const getPresence = (record: Attendance, isToday: boolean) => {
  if (!record.check_in) return isToday ? 'Not checked in' : 'No check-in';
  if (record.check_out) return 'Checked out';
  return isToday ? 'Still in' : 'No check-out';
};

export interface DayRange {
  start: number;
  end: number;
}

/* 8:00 to 18:00, widened to whole hours when someone came earlier or left later. */
export const getDayRange = (records: Attendance[], isToday: boolean): DayRange => {
  const times = records.flatMap((record) => {
    const end = getEndMinutes(record, isToday);
    return [
      ...(record.check_in ? [toMinutes(record.check_in)] : []),
      ...(end !== null ? [end] : []),
    ];
  });

  return {
    start: Math.floor(Math.min(8 * 60, ...times) / 60) * 60,
    end: Math.ceil(Math.max(18 * 60, ...times) / 60) * 60,
  };
};

export const toPercent = (minutes: number, { start, end }: DayRange) =>
  ((minutes - start) / (end - start)) * 100;
