import { useState } from 'react';
import { toast } from 'sonner';
import { getErrorMessage } from '../../../admin-portal/employees/service/employeeService';
import { getToday } from '../../../admin-portal/leave/utils/leaveCalendar';
import { formatDays } from '../../../admin-portal/leave/utils/leaveFormat';
import { createMyLeaveRequest } from '../service/leaveService';
import { countWorkingDays, getLastDay } from '../utils/workingDays';
import { useMyLeaveBalances } from './useMyLeave';

// Leave can't be longer than a year, so a bigger number doesn't need a last day
const MAX_DAYS = 366;

const toDays = (value: string) => {
  const days = Number(value);
  return Number.isInteger(days) && days > 0 ? days : null;
};

export function useLeaveRequestForm(onCreated: () => void) {
  const [leaveTypeId, setLeaveTypeId] = useState('');
  const [days, setDays] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Leave counts towards the year it starts in
  const startYear = Number(startDate.slice(0, 4));
  const year = String(startYear >= 2000 && startYear <= 2100 ? startYear : getToday().slice(0, 4));
  const current = useMyLeaveBalances(getToday().slice(0, 4));
  const { data: balances } = useMyLeaveBalances(year);

  const totalDays =
    startDate && endDate && startDate <= endDate ? countWorkingDays(startDate, endDate) : null;
  const balance = balances?.find((item) => item.leave_type_id === Number(leaveTypeId));
  const remaining = balance?.remaining_days ?? null;
  const requestedDays = toDays(days);

  const getDaysError = () => {
    if (!balance || requestedDays === null) return '';
    const { leave_type_name, allocated_days, remaining_days } = balance;
    if (allocated_days === null || remaining_days === null) return '';

    if (requestedDays > allocated_days) {
      return `${leave_type_name} allows ${formatDays(allocated_days)} a year. You asked for ${requestedDays}.`;
    }
    if (requestedDays > remaining_days) {
      return `You only have ${formatDays(Math.max(0, remaining_days))} of ${leave_type_name} left in ${year}. You asked for ${requestedDays}.`;
    }
    return '';
  };

  // The number of days and the last day always describe the same leave:
  // changing one updates the other.
  const fillEndDate = (start: string, count: number | null) => {
    if (start && count !== null && count <= MAX_DAYS) setEndDate(getLastDay(start, count));
  };

  const changeDays = (value: string) => {
    setDays(value);
    fillEndDate(startDate, toDays(value));
  };

  const changeStartDate = (value: string) => {
    setStartDate(value);
    fillEndDate(value, requestedDays);
  };

  const changeEndDate = (value: string) => {
    setEndDate(value);
    if (startDate && value >= startDate) setDays(String(countWorkingDays(startDate, value)));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    try {
      await createMyLeaveRequest({
        leave_type_id: Number(leaveTypeId),
        start_date: startDate,
        end_date: endDate,
        reason: reason.trim(),
      });
      toast.success('Your leave request was sent.');
      onCreated();
    } catch (error) {
      setSubmitError(getErrorMessage(error, 'Unable to send your request. Please try again.'));
      setIsSubmitting(false);
    }
  };

  return {
    leaveTypes: current.data?.filter((item) => item.is_active) ?? null,
    typesError: current.loadError,
    reloadTypes: current.reload,
    leaveTypeId,
    setLeaveTypeId,
    days,
    changeDays,
    daysError: getDaysError(),
    startDate,
    changeStartDate,
    endDate,
    changeEndDate,
    reason,
    setReason,
    year,
    totalDays,
    remaining,
    isSubmitting,
    submitError,
    handleSubmit,
  };
}
