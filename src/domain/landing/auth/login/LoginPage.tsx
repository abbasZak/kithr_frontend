import { useState } from 'react';
import { toast } from 'sonner';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { LoginUser } from './service/LoginService.ts';
// Adjust this path to wherever your assets folder is relative to this file.
import kithHrLogo from '@/assets/KithHrLogo.jpeg';
import useAuth from '@/hooks/useAuth.ts';
/*
  Brand tokens (sampled from the KithHR logo)
  navy #1E2A3F · navy-deep #141D2E · green #0F9D6B · green-dark #0B8A5C · green-tint #E7F6EF
*/

const inputClass =
  'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[0.95rem] text-[#1E2A3F] ' +
  'placeholder:text-slate-400 outline-none transition ' +
  'hover:border-slate-300 focus:border-[#0F9D6B] focus:ring-4 focus:ring-[#0F9D6B]/15';

function EyeIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className="h-[18px] w-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M1.5 10S4.5 4.5 10 4.5 18.5 10 18.5 10 15.5 15.5 10 15.5 1.5 10 1.5 10z" />
      <circle cx="10" cy="10" r="2.5" />
      {!open && <path d="M3 3l14 14" />}
    </svg>
  );
}

const LoginPage = () => {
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

  return (
    <div
      className="min-h-screen bg-white text-[#1E2A3F] lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
      style={{
        fontFamily:
          "'Plus Jakarta Sans', 'Inter', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif",
      }}
    >
      {/* ───────── Brand panel ───────── */}
      <aside className="relative hidden overflow-hidden bg-[#141D2E] text-white lg:flex lg:flex-col lg:justify-between lg:px-14 lg:py-14">
        <div className="relative z-10 max-w-md">
          <p className="text-xl font-extrabold tracking-tight">
            Kith<span className="font-medium text-white/70">HR</span>
          </p>

          <h2 className="mt-20 text-[2.6rem] font-extrabold leading-[1.08] tracking-tight">
            Welcome back. Your team is waiting.
          </h2>

          <p className="mt-6 max-w-sm text-[0.95rem] leading-7 text-slate-300">
            Sign in to check today's attendance, review leave requests and keep
            your people data in order.
          </p>
        </div>

        {/* Decorative dashboard glimpse */}
        <div
          className="relative z-10 w-full max-w-xs rounded-2xl border border-white/10 bg-white/[0.04] p-5"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-400">
              Attendance rate
            </p>
            <span className="rounded-full bg-[#0F9D6B]/20 px-2 py-0.5 text-[0.65rem] font-semibold text-[#2FD39A]">
              Today
            </span>
          </div>
          <p className="mt-3 text-3xl font-extrabold tracking-tight">87.1%</p>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-[87.1%] rounded-full bg-[#0F9D6B]" />
          </div>
        </div>

        {/* Rising bars, echoing the logo mark */}
        <div
          className="pointer-events-none absolute -bottom-4 right-10 flex items-end gap-4"
          aria-hidden="true"
        >
          <div className="h-32 w-16 rounded-2xl bg-[#1E2A3F]" />
          <div className="h-56 w-16 rounded-2xl bg-[#26354F]" />
          <div className="h-80 w-16 rounded-2xl bg-[#0F9D6B]" />
        </div>

        <p className="relative z-10 mt-10 text-sm text-slate-400">
          © 2026 KithHR. All rights reserved.
        </p>
      </aside>

      {/* ───────── Form panel ───────── */}
      <main className="flex min-h-screen flex-col px-6 py-8 sm:px-12 lg:min-h-0 lg:px-16">
        <header className="flex items-center justify-between">
          {/* mix-blend-multiply removes the logo's white background; the
              negative margins trim the whitespace baked into the JPEG. */}
          <div className="-my-5 -ml-5 h-28 w-28 overflow-hidden sm:h-32 sm:w-32">
            <img
              src={kithHrLogo}
              alt="KithHR"
              className="h-full w-full object-contain mix-blend-multiply"
            />
          </div>

          <p className="text-sm text-slate-500">
            New to KithHR?{' '}
            <a
              href="/registration"
              className="font-semibold text-[#0F9D6B] underline-offset-4 hover:underline focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F9D6B]/40"
            >
              Create an account
            </a>
          </p>
        </header>

        <div className="mx-auto flex w-full max-w-[28rem] flex-1 flex-col justify-center py-10">
          <div>
            <h1 className="text-[1.9rem] font-extrabold leading-tight tracking-tight text-[#1E2A3F]">
              Sign in to your account
            </h1>
            <p className="mt-2 text-[0.95rem] leading-6 text-slate-500">
              Enter your details to access your KithHR workspace.
            </p>
          </div>

          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_2px_rgba(30,42,63,0.04),0_8px_24px_-12px_rgba(30,42,63,0.12)] sm:p-8">
            <form
              className="space-y-5"
              onSubmit={(event) => {
                event.preventDefault();
                void handleLogin();
              }}
            >
              <div>
                <label
                  htmlFor="login-email"
                  className="mb-1.5 block text-sm font-semibold text-[#1E2A3F]"
                >
                  Email address
                </label>
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  className={inputClass}
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="login-password"
                    className="block text-sm font-semibold text-[#1E2A3F]"
                  >
                    Password
                  </label>
                  <a
                    href="/forgot-password"
                    className="text-xs font-semibold text-[#0F9D6B] underline-offset-4 hover:underline focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F9D6B]/40"
                  >
                    Forgot password?
                  </a>
                </div>

                <div className="relative">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                    placeholder="Enter your password"
                    className={`${inputClass} pr-12`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={showPassword}
                    className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition hover:text-[#1E2A3F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F9D6B]/40"
                  >
                    <EyeIcon open={showPassword} />
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
                className="group mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F9D6B] px-5 py-3.5 text-[0.95rem] font-semibold text-white shadow-[0_1px_2px_rgba(15,157,107,0.3)] transition hover:bg-[#0B8A5C] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0F9D6B]/30 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-[#0F9D6B]"
              >
                {isSubmitting && (
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 animate-spin"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="9"
                      stroke="currentColor"
                      strokeOpacity="0.3"
                      strokeWidth="3"
                    />
                    <path
                      d="M21 12a9 9 0 00-9-9"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                )}
                {isSubmitting ? 'Signing in…' : 'Sign in'}
                {!isSubmitting && (
                  <svg
                    viewBox="0 0 20 20"
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 10h12M11 5l5 5-5 5" />
                  </svg>
                )}
              </button>
            </form>
          </div>
        </div>

        <p className="text-center text-xs text-slate-400 lg:hidden">
          © 2026 KithHR. All rights reserved.
        </p>
      </main>
    </div>
  );
};

export default LoginPage;