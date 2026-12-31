import type { ReactNode } from 'react';

export interface OnboardingStep {
  label: string;
  note: string;
  content: ReactNode;
}

interface StepFormProps {
  steps: OnboardingStep[];
  step: number;
  error: string;
  isSubmitting: boolean;
  goBack: () => void;
  handleSubmit: () => Promise<void>;
}

function StepForm({ steps, step, error, isSubmitting, goBack, handleSubmit }: StepFormProps) {
  const isLastStep = step === steps.length - 1;
  const { label, note, content } = steps[step];

  return (
    <>
      <ol className="mt-7 grid grid-cols-4 gap-2">
        {steps.map((item, index) => (
          <li key={item.label} aria-current={index === step ? 'step' : undefined}>
            <span
              className={`block h-1.5 rounded-full transition-colors duration-300 ${
                index <= step ? 'bg-[#0F9D6B]' : 'bg-slate-200'
              }`}
            />
            <span
              className={`mt-2 block text-xs font-semibold ${
                index === step ? 'text-[#1E2A3F]' : 'text-slate-500'
              }`}
            >
              {item.label}
            </span>
          </li>
        ))}
      </ol>

      <form
        className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_2px_rgba(30,42,63,0.04),0_8px_24px_-12px_rgba(30,42,63,0.12)] sm:p-8"
        onSubmit={(event) => {
          event.preventDefault();
          void handleSubmit();
        }}
      >
        {/* The key replays the entrance each time the step changes */}
        <div key={step} className="animate-rise space-y-5">
          <div>
            <h2 className="text-lg font-bold tracking-tight">{label}</h2>
            <p className="mt-1 text-sm text-slate-500">{note}</p>
          </div>
          {content}
        </div>

        {error && (
          <p role="alert" className="mt-5 text-sm font-medium text-red-600">
            {error}
          </p>
        )}

        <div className="mt-7 flex gap-3">
          {step > 0 && (
            <button
              type="button"
              onClick={goBack}
              disabled={isSubmitting}
              className="flex-1 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-[0.95rem] font-semibold transition hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1E2A3F]/10 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Back
            </button>
          )}
          <button
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className="flex-[1.6] rounded-xl bg-[#0F9D6B] px-5 py-3.5 text-[0.95rem] font-semibold text-white transition hover:bg-[#0B8A5C] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0F9D6B]/30 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {!isLastStep ? 'Continue' : isSubmitting ? 'Setting up…' : 'Finish setup'}
          </button>
        </div>
      </form>
    </>
  );
}

export default StepForm;
