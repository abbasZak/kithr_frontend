import { AboutYouStep, BankStep, NextOfKinStep, type StepProps } from './DetailsSteps.tsx';
import type { OnboardingStep } from './StepForm.tsx';

/* The three steps everyone fills in, ready for StepForm. */
export const getDetailsSteps = (props: StepProps): OnboardingStep[] => [
  {
    label: 'About you',
    note: 'Your employer needs these for your staff record.',
    content: <AboutYouStep {...props} />,
  },
  {
    label: 'Bank account',
    note: 'This is where your salary will be paid.',
    content: <BankStep {...props} />,
  },
  {
    label: 'Next of kin',
    note: 'Someone we can call if there is an emergency.',
    content: <NextOfKinStep {...props} />,
  },
];
