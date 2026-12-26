import { useEffect, useState } from 'react';
import axios from 'axios';
import type { Department } from '@/config/globalTypes/KithrType';
import {
  createDepartment,
  searchEmployees,
  type EmployeeOption,
} from '../service/departmentService';

interface UseDepartmentFormOptions {
  onClose: () => void;
  onAddDepartment: (department: Department) => void;
}

export function useDepartmentForm({ onClose, onAddDepartment }: UseDepartmentFormOptions) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<Department['status']>('Active');
  const [managerSearch, setManagerSearch] = useState('');
  const [selectedManager, setSelectedManager] = useState<EmployeeOption | null>(null);
  const [managerOptions, setManagerOptions] = useState<EmployeeOption[]>([]);
  const [isSearchingManagers, setIsSearchingManagers] = useState(false);
  const [managerSearchError, setManagerSearchError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    const query = managerSearch.trim();
    if (selectedManager || query.length < 2) {
      return;
    }

    let active = true;
    const timeoutId = window.setTimeout(() => {
      setManagerSearchError('');

      searchEmployees(query)
        .then((employees) => {
          if (active) {
            setManagerOptions(employees);
          }
        })
        .catch(() => {
          if (active) {
            setManagerSearchError('Unable to search employees. Please try again.');
          }
        })
        .finally(() => {
          if (active) {
            setIsSearchingManagers(false);
          }
        });
    }, 250);

    return () => {
      active = false;
      window.clearTimeout(timeoutId);
    };
  }, [managerSearch, selectedManager]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    try {
      const created = await createDepartment({
        name: name.trim(),
        description: description.trim(),
        status,
        manager_id: selectedManager?.id ?? null,
      });

      onAddDepartment({
        ...created,
        manager: selectedManager?.name ?? 'Not assigned',
        manager_id: selectedManager?.id ?? null,
        employees: 0,
      });
      onClose();
    } catch (error) {
      const message = axios.isAxiosError<{ message?: string }>(error)
        ? error.response?.data?.message ?? 'Unable to create department.'
        : error instanceof Error
          ? error.message
          : 'Unable to create department.';
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleManagerSearch = (query: string) => {
    setManagerSearch(query);
    setSelectedManager(null);
    setManagerOptions([]);
    setIsSearchingManagers(query.trim().length >= 2);
    setManagerSearchError('');
    setSubmitError('');
  };

  const selectManager = (employee: EmployeeOption) => {
    setSelectedManager(employee);
    setManagerSearch('');
    setManagerOptions([]);
    setIsSearchingManagers(false);
    setSubmitError('');
  };

  const clearManager = () => {
    setSelectedManager(null);
    setManagerSearch('');
    setManagerOptions([]);
    setIsSearchingManagers(false);
  };

  return {
    name,
    setName,
    description,
    setDescription,
    status,
    setStatus,
    managerSearch,
    selectedManager,
    managerOptions,
    isSearchingManagers,
    managerSearchError,
    isSubmitting,
    submitError,
    handleManagerSearch,
    selectManager,
    clearManager,
    handleSubmit,
  };
}
