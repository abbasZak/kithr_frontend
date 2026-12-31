import { type ReactNode } from 'react';
import { X } from 'lucide-react';
import { iconButtonClass } from '@/components/ui/styles.ts';
import { useModal } from '../hooks/useModal';

interface ModalProps {
  title: string;
  onClose: () => void;
  /* For forms with a lot to choose from. */
  wide?: boolean;
  children: ReactNode;
}

/* A native dialog keeps keyboard focus inside and closes on Escape. */
function Modal({ title, onClose, wide = false, children }: ModalProps) {
  const { dialogRef, titleId } = useModal();

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className={`m-auto w-[calc(100%-2rem)] rounded-3xl bg-white text-ink shadow-2xl backdrop:bg-ink/60 ${
        wide ? 'max-w-2xl' : 'max-w-lg'
      }`}
    >
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <h2 id={titleId} className="text-lg font-semibold text-ink">
          {title}
        </h2>
        <button
          type="button"
          onClick={onClose}
          className={iconButtonClass}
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
