import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import useAuth from '@/hooks/useAuth.ts';
import type { EmployeeDetails } from '@/config/globalTypes/EmployeeDetails.ts';
import { getErrorMessage } from '@/domain/admin-portal/employees/service/employeeService.ts';
import { acceptInvite, getInvite } from '../service/AcceptInviteService.ts';
import type { Invite } from '../types/invite.ts';
import { useOnboardingForm } from './useOnboardingForm.ts';

export function useAcceptInvite(stepCount: number) {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const [invite, setInvite] = useState<Invite | null>(null);
  const [inviteError, setInviteError] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const navigate = useNavigate();
  const { setToken, setUser } = useAuth();

  useEffect(() => {
    if (!token) return;
    let active = true;

    getInvite(token)
      .then((loaded) => {
        if (active) setInvite(loaded);
      })
      .catch((err) => {
        if (active) {
          setInviteError(getErrorMessage(err, 'We could not check your invitation. Please try again.'));
        }
      });

    return () => {
      active = false;
    };
  }, [token]);

  const onFinish = async (details: EmployeeDetails) => {
    if (!token) return;
    if (password !== confirmPassword) return 'Passwords do not match.';

    const response = await acceptInvite(token, password, details);
    sessionStorage.setItem('authToken', response.token);
    sessionStorage.setItem('authUser', JSON.stringify(response.user));
    setToken(response.token);
    setUser(response.user);
    toast.success(response.message);
    navigate('/employee/dashboard', { replace: true });
  };

  const form = useOnboardingForm({
    stepCount,
    onFinish,
    errorMessage: 'Unable to set up your account.',
  });

  return {
    token,
    invite,
    inviteError,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    form,
  };
}
