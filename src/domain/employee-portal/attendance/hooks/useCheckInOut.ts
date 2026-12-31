import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { getErrorMessage } from '../../../admin-portal/employees/service/employeeService';
import { checkIn, checkOut } from '../service/attendanceService';

export function useCheckInOut(onChanged: () => void) {
  const [isBusy, setIsBusy] = useState(false);
  const [now, setNow] = useState(() => new Date());

  // Keeps the clock and the hours so far up to date
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 5_000);
    return () => window.clearInterval(timer);
  }, []);

  const save = async (action: () => Promise<void>, success: string) => {
    setIsBusy(true);
    try {
      await action();
      toast.success(success);
    } catch (error) {
      toast.error(getErrorMessage(error, 'Unable to save your attendance. Please try again.'));
    } finally {
      setIsBusy(false);
      // After an error too: it may already have been done in another tab
      onChanged();
    }
  };

  return {
    now,
    isBusy,
    handleCheckIn: () => save(checkIn, 'You are checked in.'),
    handleCheckOut: () => save(checkOut, 'You are checked out.'),
  };
}
