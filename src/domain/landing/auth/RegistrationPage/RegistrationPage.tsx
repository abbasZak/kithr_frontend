import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import OrganizationStep from "./OrganizationStep";
import UserStep from "./UserStep";
import { useOnboarding } from "./hooks/useOnboarding";
import {
  isEmployeeRange,
  type CreateUserWithOrgPayload,
} from "./type/RegistrationType";
import { createAccount } from './service/RegistrationService.ts';
import kithHrLogo from "../../../../assets/KithHrLogo.jpeg";

/*
  Brand tokens (sampled from the KithHR logo)
  navy        #1E2A3F
  navy-deep   #141D2E
  green       #0F9D6B
  green-dark  #0B8A5C
  green-tint  #E7F6EF
*/

const STEPS = [
  { id: 1, label: "Organization", hint: "Company details" },
  { id: 2, label: "Administrator", hint: "Your login" },
] as const;

const BENEFITS = [
  "Employee records, leave and payroll in one workspace",
  "Invite your team as soon as your account is ready",
  "Set up in about two minutes, no card required",
];

function RegistrationPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [registrationComplete, setRegistrationComplete] = useState(false);
  const { organization, user } = useOnboarding();
  const navigate = useNavigate();

  const nextStep = () => {
    if (!organization.country) {
      toast.error("Choose a country from the search results.");
      return;
    }

    if (!isEmployeeRange(organization.employeeRange)) {
      toast.error("Select an employee range.");
      return;
    }

    setCurrentStep(2);
  };
  const previousStep = () => setCurrentStep(1);

  const handleRegistration = async () => {
    if (isSubmitting || registrationComplete) return;

    if (user.password.length < 6) {
      toast.error("Password must be at least 6 characters long.");
      return;
    }

    if (user.password !== user.confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    if (
      !organization.name.trim() ||
      !organization.industry ||
      !organization.country ||
      !organization.organizationEmail.trim() ||
      !isEmployeeRange(organization.employeeRange) ||
      !user.name.trim() ||
      !user.email.trim()
    ) {
      toast.error("Complete all required fields before creating your account.");
      return;
    }

    const registrationPayload: CreateUserWithOrgPayload = {
      organization: {
        name: organization.name.trim(),
        industry: organization.industry,
        employeeRange: organization.employeeRange,
        country: organization.country,
        organizationEmail: organization.organizationEmail.trim(),
      },
      user: {
        name: user.name.trim(),
        email: user.email.trim(),
        password: user.password,
      },
    };

    setIsSubmitting(true);
    try {
      const response = await createAccount(registrationPayload);
      sessionStorage.setItem("authToken", response.token);
      setRegistrationComplete(true);
      toast.success(response.message || "Account created successfully.");
      navigate("/admin/dashboard", { replace: true });
    } catch (error) {
      const message = axios.isAxiosError<{ message?: string }>(error)
        ? error.response?.data?.message ?? error.message
        : error instanceof Error
          ? error.message
          : "Unable to create your account.";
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
            Your people data, in one place that grows with you.
          </h2>

          <ul className="mt-10 space-y-4">
            {BENEFITS.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0F9D6B]">
                  <svg
                    viewBox="0 0 12 12"
                    className="h-3 w-3 text-white"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M2.5 6.5l2.2 2.2 4.8-5" />
                  </svg>
                </span>
                <span className="text-[0.95rem] leading-6 text-slate-300">
                  {benefit}
                </span>
              </li>
            ))}
          </ul>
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

        <p className="relative z-10 text-sm text-slate-400">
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
            Already have an account?{" "}
            <a
              href="/login"
              className="font-semibold text-[#0F9D6B] underline-offset-4 hover:underline focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F9D6B]/40"
            >
              Sign in
            </a>
          </p>
        </header>

        <div className="mx-auto flex w-full max-w-[34rem] flex-1 flex-col justify-center py-10">
          <div>
            <h1 className="text-[1.9rem] font-extrabold leading-tight tracking-tight text-[#1E2A3F]">
              Create your KithHR account
            </h1>
            <p className="mt-2 text-[0.95rem] leading-6 text-slate-500">
              Two short steps: tell us about your company, then set up your
              admin login.
            </p>
          </div>

          {/* Progress */}
          <nav aria-label="Registration progress" className="mt-9">
            <ol className="grid grid-cols-2 gap-3">
              {STEPS.map((step) => {
                const isDone = currentStep > step.id;
                const isCurrent = currentStep === step.id;
                return (
                  <li
                    key={step.id}
                    aria-current={isCurrent ? "step" : undefined}
                  >
                    <div
                      className={`h-1.5 rounded-full transition-colors duration-300 ${
                        isDone
                          ? "bg-[#0F9D6B]"
                          : isCurrent
                            ? "bg-[#1E2A3F]"
                            : "bg-slate-200"
                      }`}
                    />
                    <div className="mt-3 flex items-center gap-2.5">
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                          isDone
                            ? "bg-[#0F9D6B] text-white"
                            : isCurrent
                              ? "bg-[#1E2A3F] text-white"
                              : "bg-slate-100 text-slate-400"
                        }`}
                      >
                        {isDone ? (
                          <svg
                            viewBox="0 0 12 12"
                            className="h-3 w-3"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M2.5 6.5l2.2 2.2 4.8-5" />
                          </svg>
                        ) : (
                          step.id
                        )}
                      </span>
                      <div className="leading-tight">
                        <p
                          className={`text-sm font-semibold ${
                            isCurrent || isDone
                              ? "text-[#1E2A3F]"
                              : "text-slate-400"
                          }`}
                        >
                          {step.label}
                        </p>
                        <p className="text-xs text-slate-400">{step.hint}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </nav>

          {/* Step content */}
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_2px_rgba(30,42,63,0.04),0_8px_24px_-12px_rgba(30,42,63,0.12)] sm:p-8">
            {currentStep === 1 ? (
              <OrganizationStep onNext={nextStep} />
            ) : (
              <UserStep
                onBack={previousStep}
                onSubmit={handleRegistration}
                isSubmitting={isSubmitting}
                isSubmitted={registrationComplete}
              />
            )}
          </div>
        </div>

        <p className="text-center text-xs text-slate-400 lg:hidden">
          © 2026 KithHR. All rights reserved.
        </p>
      </main>
    </div>
  );
}

export default RegistrationPage;