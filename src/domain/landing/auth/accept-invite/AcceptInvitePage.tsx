import { Link } from 'react-router-dom';
import { Field, PasswordInput } from '../RegistrationPage/UserStep.tsx';
import { getDetailsSteps } from './components/getDetailsSteps.tsx';
import OnboardingShell from './components/OnboardingShell.tsx';
import StepForm, { type OnboardingStep } from './components/StepForm.tsx';
import { useAcceptInvite } from './hooks/useAcceptInvite.ts';

const STEP_COUNT = 4;

const AcceptInvitePage = () => {
  const {
    token,
    invite,
    inviteError,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    form,
  } = useAcceptInvite(STEP_COUNT);

  const steps: OnboardingStep[] = [
    ...getDetailsSteps({ details: form.details, onChange: form.updateDetails }),
    {
      label: 'Password',
      note: 'You’ll use this with your email to sign in.',
      content: (
        <>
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
        </>
      ),
    },
  ];

  let title = 'Checking your invitation…';
  let intro = 'This only takes a moment.';

  if (!token) {
    title = 'This link is incomplete';
    intro = 'Open the full link from your invitation email, or ask your administrator for a new one.';
  } else if (inviteError) {
    title = 'We can’t open this invitation';
    intro = `${inviteError.replace(/\.$/, '')}. If it keeps happening, ask your administrator for a new link.`;
  } else if (invite) {
    title = `Welcome, ${invite.name}`;
    intro = `Set up your ${invite.organizationName} account. It takes about three minutes.`;
  }

  return (
    <OnboardingShell
      title={title}
      intro={intro}
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-[#0F9D6B] underline-offset-4 hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      {invite && <StepForm steps={steps} {...form} />}
    </OnboardingShell>
  );
};

export default AcceptInvitePage;
