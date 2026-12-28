import { useState } from 'react';
import { getErrorMessage } from '../../employees/service/employeeService';
import { createLeaveType } from '../service/leaveService';
import type { LeaveType } from '../types/leave';

interface UseLeaveTypeFormOptions {
  onCreated: (leaveType: LeaveType) => void;
}

export function useLeaveTypeForm({ onCreated }: UseLeaveTypeFormOptions) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [daysAllowed, setDaysAllowed] = useState('');
  const [isPaid, setIsPaid] = useState(true);
  const [isActive, setIsActive] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    try {
      const created = await createLeaveType({
        name: name.trim(),
        description: description.trim(),
        days_allowed: Number(daysAllowed),
        is_paid: isPaid,
        is_active: isActive,
      });
      onCreated(created);
      setName('');
      setDescription('');
      setDaysAllowed('');
      setIsPaid(true);
      setIsActive(true);
    } catch (error) {
      setSubmitError(getErrorMessage(error, 'Unable to add this leave type. Please try again.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    name,
    setName,
    description,
    setDescription,
    daysAllowed,
    setDaysAllowed,
    isPaid,
    setIsPaid,
    isActive,
    setIsActive,
    isSubmitting,
    submitError,
    handleSubmit,
  };
}
