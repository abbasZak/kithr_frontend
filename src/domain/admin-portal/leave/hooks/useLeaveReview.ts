import { useState } from 'react';
import { getErrorMessage } from '../../employees/service/employeeService';
import { reviewLeaveRequest } from '../service/leaveService';
import type { LeaveRequest, LeaveReviewInput } from '../types/leave';

interface UseLeaveReviewOptions {
  request: LeaveRequest;
  onReviewed: (request: LeaveRequest) => void;
}

export function useLeaveReview({ request, onReviewed }: UseLeaveReviewOptions) {
  const [isRejecting, setIsRejecting] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const submitReview = async (review: LeaveReviewInput) => {
    setIsSubmitting(true);
    setSubmitError('');

    try {
      onReviewed(await reviewLeaveRequest(request.id, review));
    } catch (error) {
      setSubmitError(getErrorMessage(error, 'Unable to save your decision. Please try again.'));
      setIsSubmitting(false);
    }
  };

  const handleApprove = () => submitReview({ status: 'approved' });

  const handleReject = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const reason = rejectionReason.trim();

    if (!reason) {
      setSubmitError('Please provide a reason for the rejection.');
      return;
    }

    submitReview({ status: 'rejected', rejection_reason: reason });
  };

  const toggleRejecting = (value: boolean) => {
    setIsRejecting(value);
    setSubmitError('');
  };

  return {
    isRejecting,
    toggleRejecting,
    rejectionReason,
    setRejectionReason,
    isSubmitting,
    submitError,
    handleApprove,
    handleReject,
  };
}
