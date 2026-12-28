import type { LeaveStatus } from '../types/leave';

export const statusLabels: Record<LeaveStatus, string> = {
  pending: 'Pending',
  approved: 'Approved',
  rejected: 'Rejected',
  cancelled: 'Cancelled',
};

// Without a time, "YYYY-MM-DD" is read as UTC and can show the previous day
export const parseDate = (value: string) =>
  new Date(value.length === 10 ? `${value}T00:00:00` : value);

export const formatDate = (value: string) =>
  parseDate(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

export const formatShortDate = (value: string) =>
  parseDate(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

export const formatDateRange = (start: string, end: string) =>
  start === end ? formatShortDate(start) : `${formatShortDate(start)} – ${formatShortDate(end)}`;

export const formatDays = (days: number) => `${days} ${days === 1 ? 'day' : 'days'}`;

export const getInitials = (name: string) => {
  const words = name.trim().split(/\s+/);
  const last = words.length > 1 ? words[words.length - 1] : '';
  return `${words[0].charAt(0)}${last.charAt(0)}`.toUpperCase();
};
