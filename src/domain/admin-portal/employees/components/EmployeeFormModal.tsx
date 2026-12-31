import { buttonClass, inputClass, labelClass } from '@/components/ui/styles.ts';
import { Link } from 'react-router-dom';
import type { Department } from '@/config/globalTypes/KithrType';
import { useEmployeeForm } from '../hooks/useEmployeeForm';
import type { Employee } from '../types/employee';
import { assignableStatuses } from '../utils/employeeStatus';
import Modal from './Modal';

interface EmployeeFormModalProps {
  /* Leave out to add a new employee. */
  employee?: Employee;
  departments: Department[];
  onClose: () => void;
  onSaved: (message: string) => void;
}

function EmployeeFormModal({ employee, departments, onClose, onSaved }: EmployeeFormModalProps) {
  const {
    name,
    setName,
    email,
    setEmail,
    phone,
    setPhone,
    departmentId,
    setDepartmentId,
    status,
    setStatus,
    isSubmitting,
    submitError,
    handleSubmit,
  } = useEmployeeForm({ employee, onSaved });

  const title = employee ? 'Edit employee' : 'Add employee';

  if (departments.length === 0) {
    return (
      <Modal title={title} onClose={onClose}>
        <p className="text-sm leading-6 text-body">
          Every employee belongs to a department, and you don’t have any yet.
        </p>
        <Link
          to="/admin/departments"
          className={`${buttonClass('primary')} mt-5`}
        >
          Go to departments
        </Link>
      </Modal>
    );
  }

  return (
    <Modal title={title} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="employee-name" className={labelClass}>Full name</label>
          <input
            id="employee-name"
            required
            maxLength={120}
            value={name}
            onChange={(event) => setName(event.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="employee-email" className={labelClass}>Email</label>
          <input
            id="employee-email"
            type="email"
            required
            maxLength={200}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="employee-phone" className={labelClass}>Phone number</label>
          <input
            id="employee-phone"
            type="tel"
            required
            minLength={7}
            maxLength={20}
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="employee-department" className={labelClass}>Department</label>
          <select
            id="employee-department"
            required
            value={departmentId}
            onChange={(event) => setDepartmentId(event.target.value)}
            className={inputClass}
          >
            <option value="" disabled>Choose a department</option>
            {departments.map((department) => (
              <option key={department.id} value={department.id}>
                {department.name}
                {department.status === 'Inactive' ? ' (inactive)' : ''}
              </option>
            ))}
          </select>
        </div>

        {employee?.status === 'Invited' && (
          <p className="text-sm text-muted">
            You can change their status once they accept their invitation.
          </p>
        )}
        {employee && employee.status !== 'Invited' && (
          <div>
            <label htmlFor="employee-status" className={labelClass}>Status</label>
            <select
              id="employee-status"
              value={status}
              onChange={(event) =>
                setStatus(assignableStatuses.find((option) => option === event.target.value))
              }
              className={inputClass}
            >
              {assignableStatuses.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            {status === 'Exited' && employee.status !== 'Exited' && (
              <p className="mt-2 text-sm text-amber-800">
                Saving this stops them logging in and removes any admin access and roles they have.
              </p>
            )}
          </div>
        )}

        {submitError && (
          <p role="alert" className="text-sm text-red-700">{submitError}</p>
        )}

        <div className="flex justify-end gap-3 border-t border-line pt-5">
          <button
            type="button"
            onClick={onClose}
            className={buttonClass('secondary')}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className={buttonClass('primary')}
          >
            {isSubmitting ? 'Saving...' : employee ? 'Save changes' : 'Add employee'}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default EmployeeFormModal;
