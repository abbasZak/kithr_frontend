import type { Employee } from '../types/employee';
import Modal from './Modal';

interface EmployeeViewModalProps {
  employee: Employee;
  onClose: () => void;
  onEdit: () => void;
}

function EmployeeViewModal({ employee, onClose, onEdit }: EmployeeViewModalProps) {
  const details = [
    { label: 'Email', value: employee.email },
    { label: 'Phone number', value: employee.phone ?? 'Not provided' },
    { label: 'Department', value: employee.departmentName ?? 'Not assigned' },
    {
      label: 'Added on',
      value: new Date(employee.createdAt).toLocaleDateString(undefined, { dateStyle: 'long' }),
    },
  ];

  return (
    <Modal title={employee.name} onClose={onClose}>
      <dl className="space-y-4">
        {details.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-sm text-[#64748B]">{label}</dt>
            <dd className="mt-0.5 font-medium [overflow-wrap:anywhere]">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-6 flex justify-end border-t border-[#E2E8F0] pt-5">
        <button
          type="button"
          onClick={onEdit}
          className="rounded-lg bg-[#142D4E] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1E416B]"
        >
          Edit employee
        </button>
      </div>
    </Modal>
  );
}

export default EmployeeViewModal;
