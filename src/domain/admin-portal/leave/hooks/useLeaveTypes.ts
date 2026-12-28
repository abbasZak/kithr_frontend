import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { getErrorMessage } from '../../employees/service/employeeService';
import { getLeaveTypes } from '../service/leaveService';
import type { LeaveType } from '../types/leave';

export function useLeaveTypes() {
  const [leaveTypes, setLeaveTypes] = useState<LeaveType[] | null>(null);
  const [loadError, setLoadError] = useState('');
  // Changing this number triggers a reload
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    let active = true;

    getLeaveTypes()
      .then((loadedTypes) => {
        if (!active) return;
        setLeaveTypes(loadedTypes);
        setLoadError('');
      })
      .catch((error) => {
        if (active) {
          setLoadError(getErrorMessage(error, 'Unable to load leave types. Please try again.'));
        }
      });

    return () => {
      active = false;
    };
  }, [reloadCount]);

  const reload = () => setReloadCount((count) => count + 1);

  const handleCreated = (created: LeaveType) => {
    toast.success(`${created.name} was added.`);
    setLeaveTypes((current) =>
      [...(current ?? []), created].sort((a, b) => a.name.localeCompare(b.name))
    );
  };

  return {
    leaveTypes,
    loadError,
    reload,
    handleCreated,
  };
}
