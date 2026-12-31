import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import type { EmployeeDetails } from '@/config/globalTypes/EmployeeDetails.ts';
import { getDepartments } from '@/domain/admin-portal/department/service/departmentService.ts';
import { useOnboardingForm } from '@/domain/landing/auth/accept-invite/hooks/useOnboardingForm.ts';
import { useApiData } from '../../shared/hooks/useApiData';
import { createMyEmployeeRecord, hasEmployeeRecord } from '../service/onboardingService';

export function useOnboarding(stepCount: number) {
  const [phone, setPhone] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const navigate = useNavigate();
  const record = useApiData(hasEmployeeRecord, 'me', 'Unable to check your profile. Please try again.');
  const departments = useApiData(
    getDepartments,
    'departments',
    'Unable to load departments. Please try again.'
  );

  const onFinish = async (details: EmployeeDetails) => {
    await createMyEmployeeRecord({
      phone: phone.trim(),
      departmentId: departmentId ? Number(departmentId) : null,
      details,
    });
    toast.success('Your employee profile is ready');
    navigate('/employee/dashboard', { replace: true });
  };

  const form = useOnboardingForm({
    stepCount,
    onFinish,
    errorMessage: 'Unable to create your employee profile.',
  });

  return {
    record,
    departments,
    phone,
    setPhone,
    departmentId,
    setDepartmentId,
    form,
  };
}
