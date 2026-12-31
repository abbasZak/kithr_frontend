import { type ReactNode } from 'react';
import { useOnboarding } from './hooks/useOnboarding.ts';
import { usePasswordVisibility } from './hooks/usePasswordVisibility.ts';

interface Props {
  onBack: () => void;
  onSubmit: () => Promise<void>;
  isSubmitting: boolean;
  isSubmitted: boolean;
}

/* ── Presentation helpers (no app logic) ── */

export const inputClass =
  'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[0.95rem] text-[#1E2A3F] ' +
  'placeholder:text-slate-400 outline-none transition ' +
  'hover:border-slate-300 focus:border-[#0F9D6B] focus:ring-4 focus:ring-[#0F9D6B]/15';

export function Field({
  id,
  label,
  hint,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-semibold text-[#1E2A3F]"
      >
        {label}
      </label>
      {children}
      {hint && <p className="mt-1.5 text-xs text-slate-500">{hint}</p>}
    </div>
  );
}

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

export function PasswordInput({
  id,
  value,
  onChange,
  placeholder,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  const { visible, toggleVisible } = usePasswordVisibility();

  return (
    <div className="relative">
      <input
        id={id}
        type={visible ? 'text' : 'password'}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete="new-password"
        minLength={6}
        required
        placeholder={placeholder}
        className={`${inputClass} pr-12`}
      />
      <button
        type="button"
        onClick={toggleVisible}
        aria-label={visible ? 'Hide password' : 'Show password'}
        aria-pressed={visible}
        className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition hover:text-[#1E2A3F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F9D6B]/40"
      >
        <EyeIcon open={visible} />
      </button>
    </div>
  );
}

function UserStep({ onBack, onSubmit, isSubmitting, isSubmitted }: Props) {
  const { user, updateUser } = useOnboarding();

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-lg font-bold tracking-tight text-[#1E2A3F]">
          Administrator account
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          You'll use this login to manage your organization in KithHR.
        </p>
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          void onSubmit();
        }}
      >
        <div className="space-y-5">
          <Field id="admin-name" label="Full name">
            <input
              id="admin-name"
              type="text"
              value={user.name}
              onChange={(e) => updateUser({ name: e.target.value })}
              autoComplete="name"
              required
              placeholder="Your full name"
              className={inputClass}
            />
          </Field>

          <Field id="admin-email" label="Email address">
            <input
              id="admin-email"
              type="email"
              value={user.email}
              onChange={(e) => updateUser({ email: e.target.value })}
              autoComplete="email"
              required
              placeholder="you@example.com"
              className={inputClass}
            />
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              id="admin-password"
              label="Password"
              hint="At least 6 characters."
            >
              <PasswordInput
                id="admin-password"
                value={user.password}
                onChange={(password) => updateUser({ password })}
                placeholder="Create a password"
              />
            </Field>

            <Field id="admin-confirm-password" label="Confirm password">
              <PasswordInput
                id="admin-confirm-password"
                value={user.confirmPassword}
                onChange={(confirmPassword) =>
                  updateUser({ confirmPassword })
                }
                placeholder="Repeat your password"
              />
            </Field>
          </div>
        </div>

        <div className="mt-8 flex gap-3">
          <button
            type="button"
            onClick={onBack}
            disabled={isSubmitting || isSubmitted}
            className="flex-1 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-[0.95rem] font-semibold text-[#1E2A3F] transition hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1E2A3F]/10 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Back
          </button>

          <button
            type="submit"
            disabled={isSubmitting || isSubmitted}
            aria-busy={isSubmitting}
            className="group flex flex-[1.6] items-center justify-center gap-2 rounded-xl bg-[#0F9D6B] px-5 py-3.5 text-[0.95rem] font-semibold text-white shadow-[0_1px_2px_rgba(15,157,107,0.3)] transition hover:bg-[#0B8A5C] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0F9D6B]/30 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-[#0F9D6B]"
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
            {isSubmitting
              ? 'Creating account…'
              : isSubmitted
                ? 'Account created'
                : 'Create account'}
          </button>
        </div>

        <p className="mt-5 text-center text-xs text-slate-400">
          By creating an account you agree to the KithHR terms of service and
          privacy policy.
        </p>
      </form>
    </div>
  );
}

export default UserStep;