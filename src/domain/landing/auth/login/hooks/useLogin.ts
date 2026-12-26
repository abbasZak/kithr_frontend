import { useState } from 'react';
import { toast } from 'sonner';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import useAuth from '@/hooks/useAuth.ts';
import { LoginUser } from '../service/LoginService.ts';

export function useLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const { setToken, setUser } = useAuth();
 
  const handleLogin = async () => {
    if (isSubmitting) return;

    if (!email.trim() || !password) {
      toast.error('Enter your email and password.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await LoginUser({ email: email.trim(), password });
      sessionStorage.setItem('authToken', response.token);
      sessionStorage.setItem('authUser', JSON.stringify(response.user));
      setToken(response.token);
      setUser(response.user)
      toast.success(response.message || 'Welcome back.');
      navigate(
        response.user.role === 'employee'
          ? '/employee/dashboard'
          : '/admin/dashboard',
        { replace: true }
      );
    } catch (error) {
      const message = axios.isAxiosError<{ message?: string }>(error)
        ? error.response?.data?.message ?? error.message
        : error instanceof Error
          ? error.message
          : 'Unable to sign you in.';
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    showPassword,
    setShowPassword,
    isSubmitting,
    handleLogin,
  };
}
