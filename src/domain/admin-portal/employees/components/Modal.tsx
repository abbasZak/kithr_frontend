import { useEffect, useId, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
}

/* A native dialog keeps keyboard focus inside and closes on Escape. */
function Modal({ title, onClose, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-xl bg-white text-[#1E2A3F] shadow-xl backdrop:bg-black/50"
    >
      <div className="flex items-center justify-between border-b border-[#E2E8F0] px-6 py-5">
        <h2 id={titleId} className="text-lg font-bold text-[#142D4E]">
          {title}
        </h2>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg p-2 text-[#64748B] hover:bg-[#F1F5F9]"
          aria-label="Close"
        >
          <X size={20} />
        </button>
      </div>
      <div className="p-6">{children}</div>
    </dialog>
  );
}

export default Modal;
