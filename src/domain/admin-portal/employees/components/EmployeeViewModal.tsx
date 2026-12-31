import { buttonClass } from '@/components/ui/styles.ts';
import { useEmployeeProfile } from '../hooks/useEmployeeProfile';
import type { Employee } from '../types/employee';
import Modal from './Modal';

interface EmployeeViewModalProps {
  employee: Employee;
  onClose: () => void;
  /* Left out for people who can't edit employees. */
  onEdit?: () => void;
}

interface Detail {
  label: string;
  value: string | null;
}

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString(undefined, { dateStyle: 'long' });

const maskNumber = (value: string) => '•'.repeat(value.length - 4) + value.slice(-4);

function DetailGroup({ title, details }: { title: string; details: Detail[] }) {
  return (
    <section className="border-t border-line pt-5 first:border-t-0 first:pt-0">
      <h3 className="font-bold text-ink">{title}</h3>
      <dl className="mt-3 grid gap-4 sm:grid-cols-2">
        {details.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="mt-0.5 font-medium [overflow-wrap:anywhere]">
              {value ?? <span className="font-normal text-muted">Not provided</span>}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function EmployeeViewModal({ employee, onClose, onEdit }: EmployeeViewModalProps) {
  const { profile, loadError, showNumbers, toggleNumbers } = useEmployeeProfile(employee.id);

  const showNumber = (value: string | null) =>
    value && !showNumbers ? maskNumber(value) : value;

  return (
    <Modal title={employee.name} onClose={onClose}>
      <div className="space-y-5">
        <DetailGroup
          title="Work"
          details={[
            { label: 'Email', value: employee.email },
            { label: 'Phone number', value: employee.phone },
            { label: 'Status', value: employee.status },
            { label: 'Department', value: employee.departmentName },
            { label: 'Added on', value: formatDate(employee.createdAt) },
          ]}
        />

        {!profile && !loadError && (
          <p role="status" className="text-sm text-muted">Loading personal details...</p>
        )}
        {loadError && <p role="alert" className="text-sm text-red-700">{loadError}</p>}

        {profile && (
          <>
            <DetailGroup
              title="Personal"
              details={[
                {
                  label: 'Date of birth',
                  // Midnight local time, so the day can't shift with the time zone
                  value: profile.dateOfBirth && formatDate(`${profile.dateOfBirth}T00:00:00`),
                },
                { label: 'Gender', value: profile.gender },
                { label: 'Home address', value: profile.homeAddress },
                { label: 'NIN', value: showNumber(profile.nin) },
              ]}
            />
            <DetailGroup
              title="Bank account"
              details={[
                { label: 'Bank', value: profile.bankName },
                { label: 'Account number', value: showNumber(profile.bankAccountNumber) },
                { label: 'Account name', value: profile.bankAccountName },
              ]}
            />
            <DetailGroup
              title="Next of kin"
              details={[
                { label: 'Name', value: profile.nextOfKinName },
                { label: 'Relationship', value: profile.nextOfKinRelationship },
                { label: 'Phone number', value: profile.nextOfKinPhone },
              ]}
            />
          </>
        )}
      </div>

      <div className="mt-6 flex justify-end gap-3 border-t border-line pt-5">
        {(profile?.nin || profile?.bankAccountNumber) && (
          <button
            type="button"
            onClick={toggleNumbers}
            className={buttonClass('secondary')}
          >
            {showNumbers ? 'Hide full numbers' : 'Show full numbers'}
          </button>
        )}
        {onEdit && (
          <button
            type="button"
            onClick={onEdit}
            className={buttonClass('primary')}
          >
            Edit employee
          </button>
        )}
      </div>
    </Modal>
  );
}

export default EmployeeViewModal;
