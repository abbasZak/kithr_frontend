import { useCallback, useEffect, useState } from 'react';
import { getErrorMessage } from '../../../admin-portal/employees/service/employeeService';

/* Loads data for a key, such as a month. `load` must be a function that doesn't change between renders. */
export function useApiData<T>(load: (key: string) => Promise<T>, key: string, errorMessage: string) {
  // Keeps the key with its data, so one month's data never shows under another
  const [result, setResult] = useState<{ key: string; data: T } | null>(null);
  const [failure, setFailure] = useState<{ key: string; message: string } | null>(null);
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    let active = true;

    load(key)
      .then((data) => {
        if (!active) return;
        setResult({ key, data });
        setFailure(null);
      })
      .catch((error) => {
        if (active) setFailure({ key, message: getErrorMessage(error, errorMessage) });
      });

    return () => {
      active = false;
    };
  }, [load, key, errorMessage, reloadCount]);

  const reload = useCallback(() => setReloadCount((count) => count + 1), []);

  return {
    data: result?.key === key ? result.data : null,
    loadError: failure?.key === key ? failure.message : '',
    reload,
  };
}
