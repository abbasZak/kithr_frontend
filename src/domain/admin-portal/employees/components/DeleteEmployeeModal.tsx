import { useState } from 'react';
import { deleteEmployee, getErrorMessage } from '../service/employeeService';
import type { Employee } from '../types/employee';
import Modal from './Modal';

interface DeleteEmployeeModalProps {
  employee: Employee;
  onClose: () => void;
  onDeleted: () => void;
}

function DeleteEmployeeModal({ employee, onClose, onDeleted }: DeleteEmployeeModalProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  const handleDelete = async () => {
    setIsDeleting(true);
    setDeleteError('');

    try {
      await deleteEmployee(employee.id);
      onDeleted();
    } catch (error) {
      setDeleteError(getErrorMessage(error, 'Unable to delete this employee. Please try again.'));
      setIsDeleting(false);
    }
  };

  return (
    <Modal title={`Delete ${employee.name}?`} onClose={onClose}>
      <p className="text-sm leading-6 text-[#334155]">
        This also deletes their attendance history. If they manage a department, it will be
        left without a manager. You can’t undo this.
      </p>

      {deleteError && (
        <p role="alert" className="mt-4 text-sm text-red-700">{deleteError}</p>
      )}

      <div className="mt-6 flex justify-end gap-3 border-t border-[#E2E8F0] pt-5">
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg border border-[#E2E8F0] px-5 py-2.5 text-sm font-medium text-[#334155] hover:bg-[#F8FAFC]"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleDelete}
          disabled={isDeleting}
          className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isDeleting ? 'Deleting...' : 'Delete employee'}
        </button>
      </div>
    </Modal>
  );
}

export default DeleteEmployeeModal;
