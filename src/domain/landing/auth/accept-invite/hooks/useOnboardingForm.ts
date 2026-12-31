import { useState } from 'react';
import type { EmployeeDetails } from '@/config/globalTypes/EmployeeDetails.ts';
import { getErrorMessage } from '@/domain/admin-portal/employees/service/employeeService.ts';

const EMPTY_DETAILS: EmployeeDetails = {
  dateOfBirth: '',
  gender: '',
  homeAddress: '',
  nin: '',
  bankName: '',
  bankAccountNumber: '',
  bankAccountName: '',
  nextOfKinName: '',
  nextOfKinRelationship: '',
  nextOfKinPhone: '',
};

interface OnboardingFormOptions {
  stepCount: number;
  /* Runs after the last step. Return a message to show it instead of finishing. */
  onFinish: (details: EmployeeDetails) => Promise<string | void>;
  errorMessage: string;
}

/* The steps and answers shared by invited employees and admins adding themselves. */
export function useOnboardingForm({ stepCount, onFinish, errorMessage }: OnboardingFormOptions) {
  const [step, setStep] = useState(0);
  const [details, setDetails] = useState(EMPTY_DETAILS);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateDetails = (changes: Partial<EmployeeDetails>) =>
    setDetails((current) => ({ ...current, ...changes }));

  const goBack = () => {
    setError('');
    setStep((current) => current - 1);
  };

  /* The browser has already checked the visible fields when this runs. */
  const handleSubmit = async () => {
    if (isSubmitting) return;
    setError('');

    if (step < stepCount - 1) {
      setStep(step + 1);
      return;
    }

    setIsSubmitting(true);
    try {
      const problem = await onFinish(details);
      if (problem) setError(problem);
    } catch (err) {
      setError(getErrorMessage(err, errorMessage));
    } finally {
      setIsSubmitting(false);
    }
  };

  return { step, details, updateDetails, error, isSubmitting, goBack, handleSubmit };
}
