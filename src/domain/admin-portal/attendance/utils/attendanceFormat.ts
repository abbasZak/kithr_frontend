import type { Attendance } from '../types/AttendanceType.ts';

export const formatTime = (value: string | null) =>
  value
    ? new Date(value).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    : '--';

export const formatDuration = (minutes: number) => {
  const total = Math.round(minutes);
  const hours = Math.floor(total / 60);
  return hours > 0 ? `${hours}h ${total % 60}m` : `${total}m`;
};

export const formatHour = (minutes: number) => `${String(minutes / 60).padStart(2, '0')}:00`;

const toCsvCell = (value: string) => {
  // A leading quote stops spreadsheets from running a name like "=1+1" as a formula
  const safeValue = /^[=+\-@\t\r]/.test(value) && value !== '--' ? `'${value}` : value;
  return `"${safeValue.replaceAll('"', '""')}"`;
};

export const exportAttendance = (records: Attendance[], date: string) => {
  const rows = [
    ['Employee', 'Department', 'Check In', 'Check Out', 'Status'],
    ...records.map((record) => [
      record.employee_name,
      record.department_name ?? 'Not assigned',
      formatTime(record.check_in),
      formatTime(record.check_out),
      record.status,
    ]),
  ];
  const csv = rows.map((row) => row.map(toCsvCell).join(',')).join('\r\n');
  // The BOM makes Excel read accented names correctly
  const url = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `attendance-${date}.csv`;
  link.click();
  URL.revokeObjectURL(url);
};
