import { useEffect, useState } from 'react';
import { getEmployee, getErrorMessage } from '../service/employeeService';
import type { EmployeeProfile } from '../types/employee';

export function useEmployeeProfile(employeeId: number) {
  const [profile, setProfile] = useState<EmployeeProfile | null>(null);
  const [loadError, setLoadError] = useState('');
  const [showNumbers, setShowNumbers] = useState(false);

  useEffect(() => {
    let active = true;

    getEmployee(employeeId)
      .then((loaded) => {
        if (active) setProfile(loaded);
      })
      .catch((error) => {
        if (active) {
          setLoadError(getErrorMessage(error, 'Unable to load this employee’s details.'));
        }
      });

    return () => {
      active = false;
    };
  }, [employeeId]);

  return {
    profile,
    loadError,
    showNumbers,
    toggleNumbers: () => setShowNumbers((current) => !current),
  };
}
