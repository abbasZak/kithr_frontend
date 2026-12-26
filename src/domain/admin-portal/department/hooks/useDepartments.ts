import { useEffect, useState } from 'react';
import type { Department } from '@/config/globalTypes/KithrType';
import { getDepartments } from '../service/departmentService';

export function useDepartments() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let active = true;

    getDepartments()
      .then((loadedDepartments) => {
        if (active) {
          setDepartments(loadedDepartments);
        }
      })
      .catch(() => {
        if (active) {
          setLoadError('Unable to load departments. Please try again.');
        }
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const totalEmployees = departments.reduce(
    (total, department) => total + department.employees,
    0
  );

  const activeDepartments = departments.filter(
    (department) => department.status === 'Active'
  ).length;

  const inactiveDepartments = departments.filter(
    (department) => department.status === 'Inactive'
  ).length;

  const handleAddDepartment = (newDepartment: Department) => {
    setDepartments((previousDepartments) => [
      ...previousDepartments,
      newDepartment,
    ]);
  };

  return {
    departments,
    isModalOpen,
    setIsModalOpen,
    isLoading,
    loadError,
    totalEmployees,
    activeDepartments,
    inactiveDepartments,
    handleAddDepartment,
  };
}
