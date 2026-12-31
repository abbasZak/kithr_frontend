import type { ReactNode } from 'react';
import kithHrLogo from '@/assets/KithHrLogo.jpeg';

interface OnboardingShellProps {
  title: string;
  intro: string;
  footer: ReactNode;
  children?: ReactNode;
}

function OnboardingShell({ title, intro, footer, children }: OnboardingShellProps) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white px-6 py-10 text-[#1E2A3F]">
      <img src={kithHrLogo} alt="KithHR" className="h-28 w-28 object-contain mix-blend-multiply" />

      <div className="w-full max-w-[32rem]">
        <h1 className="text-[1.9rem] font-bold leading-tight tracking-tight [overflow-wrap:anywhere]">
          {title}
        </h1>
        <p className="mt-2 text-[0.95rem] leading-6 text-slate-500">{intro}</p>

        {children}

        <p className="mt-6 text-center text-sm text-slate-500">{footer}</p>
      </div>
    </main>
  );
}

export default OnboardingShell;
