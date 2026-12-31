import Modal from '../../employees/components/Modal';
import { useDeleteRole } from '../hooks/useDeleteRole';
import type { Role } from '../types/role';
import FormActions from './FormActions';

interface DeleteRoleModalProps {
  role: Role;
  onClose: () => void;
  onDeleted: (message: string) => void;
}

function DeleteRoleModal({ role, onClose, onDeleted }: DeleteRoleModalProps) {
  const { isDeleting, deleteError, handleDelete } = useDeleteRole(role, onDeleted);

  return (
    <Modal title={`Delete ${role.name}?`} onClose={onClose}>
      <div className="space-y-5">
        <p className="text-sm leading-6 text-body">
          {role.memberCount === 0
            ? 'Nobody has this role.'
            : `${role.memberCount} ${role.memberCount === 1 ? 'person' : 'people'} will lose the access it gives.`}{' '}
          You can’t undo this.
        </p>
        <FormActions
          error={deleteError}
          isBusy={isDeleting}
          label="Delete role"
          busyLabel="Deleting..."
          onCancel={onClose}
          onDelete={handleDelete}
        />
      </div>
    </Modal>
  );
}

export default DeleteRoleModal;
