import { useState } from 'react';
import { deleteEmployee, getErrorMessage } from '../service/employeeService';
import type { Employee } from '../types/employee';

interface UseDeleteEmployeeOptions {
  employee: Employee;
  onDeleted: () => void;
}

export function useDeleteEmployee({ employee, onDeleted }: UseDeleteEmployeeOptions) {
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

  return {
    isDeleting,
    deleteError,
    handleDelete,
  };
}
