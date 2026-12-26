import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import axios from 'axios';
import useAuth from '@/hooks/useAuth.ts';
import { acceptInvite } from '../service/AcceptInviteService.ts';

export function useAcceptInvite() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const { setToken, setUser } = useAuth();

  const handleSubmit = async () => {
    if (isSubmitting || !token) return;

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setError('');
    setIsSubmitting(true);
    try {
      const response = await acceptInvite(token, password);
      sessionStorage.setItem('authToken', response.token);
      sessionStorage.setItem('authUser', JSON.stringify(response.user));
      setToken(response.token);
      setUser(response.user);
      toast.success(response.message);
      navigate('/employee/dashboard', { replace: true });
    } catch (err) {
      setError(
        axios.isAxiosError<{ message?: string }>(err)
          ? err.response?.data?.message ?? err.message
          : 'Unable to set up your account.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    token,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    error,
    isSubmitting,
    handleSubmit,
  };
}
