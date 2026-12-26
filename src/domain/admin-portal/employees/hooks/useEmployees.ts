import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import type { Department } from '@/config/globalTypes/KithrType';
import { getDepartments } from '../../department/service/departmentService';
import { getEmployees, getErrorMessage } from '../service/employeeService';
import type { Employee, EmployeePageResult } from '../types/employee';

type OpenModal =
  | { type: 'add'; departments: Department[] }
  | { type: 'edit'; employee: Employee; departments: Department[] }
  | { type: 'view' | 'delete'; employee: Employee };

export function useEmployees() {
  const [searchText, setSearchText] = useState('');
  // Everything that decides which rows to load. A new object triggers a reload.
  const [query, setQuery] = useState({ search: '', page: 1 });
  const [result, setResult] = useState<EmployeePageResult | null>(null);
  const [loadError, setLoadError] = useState('');
  const [modal, setModal] = useState<OpenModal | null>(null);

  // Wait for a pause in typing before searching
  useEffect(() => {
    const search = searchText.trim();
    const timeoutId = window.setTimeout(() => {
      setQuery((current) => (current.search === search ? current : { search, page: 1 }));
    }, 300);

    return () => window.clearTimeout(timeoutId);
  }, [searchText]);

  useEffect(() => {
    let active = true;

    getEmployees(query.search, query.page)
      .then((loaded) => {
        if (!active) return;
        setResult(loaded);
        setLoadError('');
      })
      .catch((error) => {
        if (active) {
          setLoadError(getErrorMessage(error, 'Unable to load employees. Please try again.'));
        }
      });

    return () => {
      active = false;
    };
  }, [query]);

  const reload = () => setQuery((current) => ({ ...current }));
  const closeModal = () => setModal(null);

  // Departments are loaded each time so the form always offers the current list
  const openForm = async (employee?: Employee) => {
    try {
      const departments = await getDepartments();
      setModal(employee ? { type: 'edit', employee, departments } : { type: 'add', departments });
    } catch (error) {
      toast.error(getErrorMessage(error, 'Unable to load departments. Please try again.'));
    }
  };

  const handleSaved = (message: string) => {
    toast.success(message);
    closeModal();
    reload();
  };

  const handleDeleted = (employee: Employee) => {
    toast.success(`${employee.name} was deleted.`);
    closeModal();
    // Step back if that was the last person on this page
    if (result?.data.length === 1 && query.page > 1) {
      setQuery({ ...query, page: query.page - 1 });
    } else {
      reload();
    }
  };

  const pagination = result?.pagination;

  return {
    searchText,
    setSearchText,
    query,
    setQuery,
    result,
    pagination,
    loadError,
    modal,
    setModal,
    reload,
    closeModal,
    openForm,
    handleSaved,
    handleDeleted,
  };
}
