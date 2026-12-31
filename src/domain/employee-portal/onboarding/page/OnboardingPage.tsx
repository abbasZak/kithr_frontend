import { Link, Navigate } from 'react-router-dom';
import useAuth from '@/hooks/useAuth.ts';
import { getDetailsSteps } from '@/domain/landing/auth/accept-invite/components/getDetailsSteps.tsx';
import OnboardingShell from '@/domain/landing/auth/accept-invite/components/OnboardingShell.tsx';
import StepForm, {
  type OnboardingStep,
} from '@/domain/landing/auth/accept-invite/components/StepForm.tsx';
import { Field, inputClass } from '@/domain/landing/auth/RegistrationPage/UserStep.tsx';
import LoadError from '../../../admin-portal/leave/components/LoadError';
import { useOnboarding } from '../hooks/useOnboarding';

const STEP_COUNT = 4;

function OnboardingPage() {
  const { user } = useAuth();
  const { record, departments, phone, setPhone, departmentId, setDepartmentId, form } =
    useOnboarding(STEP_COUNT);

  if (record.data) return <Navigate to="/employee/dashboard" replace />;

  const hasDepartments = departments.data !== null && departments.data.length > 0;
  const failed = record.loadError ? record : departments.loadError ? departments : null;
  const isReady = record.data === false && departments.data !== null;

  const steps: OnboardingStep[] = [
    {
      label: 'Your work',
      note: 'Where you work and how to reach you.',
      content: (
        <>
          <Field
            id="invite-department"
            label="Department"
            hint={hasDepartments ? undefined : 'You don’t have any departments yet. You can set this later.'}
          >
            <select
              id="invite-department"
              required={hasDepartments}
              disabled={!hasDepartments}
              value={departmentId}
              onChange={(event) => setDepartmentId(event.target.value)}
              className={inputClass}
            >
              <option value="">{hasDepartments ? 'Choose one' : 'No department'}</option>
              {departments.data?.map((department) => (
                <option key={department.id} value={department.id}>
                  {department.name}
                </option>
              ))}
            </select>
          </Field>
          <Field id="invite-phone" label="Phone number">
            <input
              id="invite-phone"
              type="tel"
              required
              pattern="\+?[0-9 \(\)\-]{7,19}"
              title="A phone number with at least 7 digits"
              maxLength={20}
              autoComplete="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              className={inputClass}
            />
          </Field>
        </>
      ),
    },
    ...getDetailsSteps({ details: form.details, onChange: form.updateDetails }),
  ];

  return (
    <OnboardingShell
      title={`Join as an employee, ${user?.name ?? ''}`}
      intro="You don’t have an employee record yet. Add your details once, then switch between the admin and employee views whenever you like."
      footer={
        <Link
          to="/admin/dashboard"
          className="font-semibold text-[#0F9D6B] underline-offset-4 hover:underline"
        >
          Back to admin
        </Link>
      }
    >
      {failed && (
        <div className="mt-6">
          <LoadError message={failed.loadError} onRetry={failed.reload} />
        </div>
      )}
      {!failed && !isReady && (
        <p role="status" className="mt-6 text-sm text-slate-500">Loading...</p>
      )}
      {isReady && <StepForm steps={steps} {...form} />}
    </OnboardingShell>
  );
}

export default OnboardingPage;
