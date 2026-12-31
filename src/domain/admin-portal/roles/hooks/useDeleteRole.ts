import { useState } from 'react';
import { getErrorMessage } from '../../employees/service/employeeService';
import { deleteRole } from '../service/roleService';
import type { Role } from '../types/role';

export function useDeleteRole(role: Role, onDeleted: (message: string) => void) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  const handleDelete = async () => {
    setIsDeleting(true);
    setDeleteError('');

    try {
      await deleteRole(role.id);
      onDeleted(`${role.name} was deleted.`);
    } catch (error) {
      setDeleteError(getErrorMessage(error, 'Unable to delete this role. Please try again.'));
      setIsDeleting(false);
    }
  };

  return { isDeleting, deleteError, handleDelete };
}
