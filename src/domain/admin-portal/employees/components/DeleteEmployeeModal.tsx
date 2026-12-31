import { buttonClass } from '@/components/ui/styles.ts';
import { useDeleteEmployee } from '../hooks/useDeleteEmployee';
import type { Employee } from '../types/employee';
import Modal from './Modal';

interface DeleteEmployeeModalProps {
  employee: Employee;
  onClose: () => void;
  onDeleted: () => void;
}

function DeleteEmployeeModal({ employee, onClose, onDeleted }: DeleteEmployeeModalProps) {
  const { isDeleting, deleteError, handleDelete } = useDeleteEmployee({ employee, onDeleted });

  return (
    <Modal title={`Delete ${employee.name}?`} onClose={onClose}>
      <p className="text-sm leading-6 text-body">
        This also deletes their attendance history. If they manage a department, it will be
        left without a manager. You can’t undo this.
      </p>

      {deleteError && (
        <p role="alert" className="mt-4 text-sm text-red-700">{deleteError}</p>
      )}

      <div className="mt-6 flex justify-end gap-3 border-t border-line pt-5">
        <button
          type="button"
          onClick={onClose}
          className={buttonClass('secondary')}
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleDelete}
          disabled={isDeleting}
          className={buttonClass('danger')}
        >
          {isDeleting ? 'Deleting...' : 'Delete employee'}
        </button>
      </div>
    </Modal>
  );
}

export default DeleteEmployeeModal;
