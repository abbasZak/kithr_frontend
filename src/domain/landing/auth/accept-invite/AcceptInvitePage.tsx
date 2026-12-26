import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import axios from 'axios';
import kithHrLogo from '@/assets/KithHrLogo.jpeg';
import useAuth from '@/hooks/useAuth.ts';
import { Field, PasswordInput } from '../RegistrationPage/UserStep.tsx';
import { acceptInvite } from './service/AcceptInviteService.ts';

const AcceptInvitePage = () => {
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

  return (
    <main
      className="flex min-h-screen flex-col items-center justify-center bg-white px-6 py-10 text-[#1E2A3F]"
      style={{
        fontFamily:
          "'Plus Jakarta Sans', 'Inter', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif",
      }}
    >
      <img
        src={kithHrLogo}
        alt="KithHR"
        className="h-32 w-32 object-contain mix-blend-multiply"
      />

      <div className="w-full max-w-[28rem]">
        <h1 className="text-[1.9rem] font-extrabold leading-tight tracking-tight">
          {token ? 'Set up your account' : 'This link is incomplete'}
        </h1>
        <p className="mt-2 text-[0.95rem] leading-6 text-slate-500">
          {token
            ? 'Choose a password to accept your invitation.'
            : 'Open the full link from your invitation email, or ask your administrator for a new one.'}
        </p>

        {token && (
          <form
            className="mt-8 space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_2px_rgba(30,42,63,0.04),0_8px_24px_-12px_rgba(30,42,63,0.12)] sm:p-8"
            onSubmit={(event) => {
              event.preventDefault();
              void handleSubmit();
            }}
          >
            <Field id="invite-password" label="Password" hint="At least 6 characters.">
              <PasswordInput
                id="invite-password"
                value={password}
                onChange={setPassword}
                placeholder="Create a password"
              />
            </Field>

            <Field id="invite-confirm-password" label="Confirm password">
              <PasswordInput
                id="invite-confirm-password"
                value={confirmPassword}
                onChange={setConfirmPassword}
                placeholder="Repeat your password"
              />
            </Field>

            {error && (
              <p role="alert" className="text-sm font-medium text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
              className="w-full rounded-xl bg-[#0F9D6B] px-5 py-3.5 text-[0.95rem] font-semibold text-white transition hover:bg-[#0B8A5C] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0F9D6B]/30 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? 'Setting up…' : 'Accept invitation'}
            </button>
          </form>
        )}

        <p className="mt-6 text-center text-sm text-slate-500">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-[#0F9D6B] underline-offset-4 hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
};

export default AcceptInvitePage;
