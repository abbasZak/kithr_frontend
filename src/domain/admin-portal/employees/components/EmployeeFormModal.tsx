import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Department } from '@/config/globalTypes/KithrType';
import { createEmployee, getErrorMessage, updateEmployee } from '../service/employeeService';
import type { Employee } from '../types/employee';
import Modal from './Modal';

interface EmployeeFormModalProps {
  /* Leave out to add a new employee. */
  employee?: Employee;
  departments: Department[];
  onClose: () => void;
  onSaved: (message: string) => void;
}

const labelClass = 'mb-2 block text-sm font-medium text-[#334155]';
const inputClass =
  'w-full rounded-lg border border-[#E2E8F0] bg-white px-4 py-3 text-sm outline-none ' +
  'focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/10';

function EmployeeFormModal({ employee, departments, onClose, onSaved }: EmployeeFormModalProps) {
  const [name, setName] = useState(employee?.name ?? '');
  const [email, setEmail] = useState(employee?.email ?? '');
  const [phone, setPhone] = useState(employee?.phone ?? '');
  const [departmentId, setDepartmentId] = useState(String(employee?.departmentId ?? ''));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    const input = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      departmentId: Number(departmentId),
    };

    try {
      if (employee) {
        await updateEmployee(employee.id, input);
        onSaved(`${input.name} was updated.`);
      } else {
        await createEmployee(input);
        onSaved(`${input.name} was added.`);
      }
    } catch (error) {
      setSubmitError(getErrorMessage(error, 'Unable to save this employee. Please try again.'));
      setIsSubmitting(false);
    }
  };

  const title = employee ? 'Edit employee' : 'Add employee';

  if (departments.length === 0) {
    return (
      <Modal title={title} onClose={onClose}>
        <p className="text-sm leading-6 text-[#334155]">
          Every employee belongs to a department, and you don’t have any yet.
        </p>
        <Link
          to="/admin/departments"
          className="mt-5 inline-block rounded-lg bg-[#142D4E] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1E416B]"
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

        {submitError && (
          <p role="alert" className="text-sm text-red-700">{submitError}</p>
        )}

        <div className="flex justify-end gap-3 border-t border-[#E2E8F0] pt-5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#E2E8F0] px-5 py-2.5 text-sm font-medium text-[#334155] hover:bg-[#F8FAFC]"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-lg bg-[#142D4E] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1E416B] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? 'Saving...' : employee ? 'Save changes' : 'Add employee'}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default EmployeeFormModal;
