import { useEffect, useId, useRef } from 'react';

export function useModal() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return {
    dialogRef,
    titleId,
  };
}
