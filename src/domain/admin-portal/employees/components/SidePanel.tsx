import { type ReactNode } from 'react';
import { X } from 'lucide-react';
import { getInitials } from '../../leave/utils/leaveFormat';
import { useModal } from '../hooks/useModal';

interface SidePanelProps {
  name: string;
  department: string | null;
  onClose: () => void;
  /* Turn off while there is unsaved text, so a stray click doesn't lose it. */
  closeOnBackdrop?: boolean;
  /* Shown in the dark header, under the employee's name. */
  highlight: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
}

/* A native dialog keeps keyboard focus inside and closes on Escape. */
function SidePanel({
  name,
  department,
  onClose,
  closeOnBackdrop = true,
  highlight,
  footer,
  children,
}: SidePanelProps) {
  const { dialogRef, titleId } = useModal();

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        // A click on the dialog itself is on the backdrop
        if (event.target === event.currentTarget && closeOnBackdrop) onClose();
      }}
      className="m-0 ml-auto h-dvh max-h-none w-full max-w-[480px] bg-white text-[#1E2A3F] shadow-2xl transition-transform duration-300 ease-out backdrop:bg-[#0B1220]/50 starting:open:translate-x-full motion-reduce:transition-none"
    >
      <div className="flex h-full flex-col">
        <header className="shrink-0 bg-[#141D2E] px-6 pb-7 pt-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-sm font-bold text-white"
              >
                {getInitials(name)}
              </span>
              <div className="min-w-0">
                <h2 id={titleId} className="truncate text-lg font-bold text-white">
                  {name}
                </h2>
                <p className="truncate text-sm text-slate-300">{department ?? 'No department'}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="rounded-lg p-2 text-slate-300 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#2FD39A]"
            >
              <X size={20} />
            </button>
          </div>

          <div className="mt-7">{highlight}</div>
        </header>

        <div className="flex-1 space-y-7 overflow-y-auto px-6 py-6">{children}</div>

        {footer && (
          <footer className="shrink-0 border-t border-[#E2E8F0] px-6 py-5">{footer}</footer>
        )}
      </div>
    </dialog>
  );
}

export default SidePanel;
