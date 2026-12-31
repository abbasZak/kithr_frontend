import { useState } from 'react';

interface ConfirmButtonProps {
  label: string;
  question: string;
  confirmLabel: string;
  keepLabel: string;
  isBusy: boolean;
  className: string;
  /* For use on a dark background */
  dark?: boolean;
  onConfirm: () => void;
}

/* Asks once more before doing something that can't be undone. */
function ConfirmButton({
  label,
  question,
  confirmLabel,
  keepLabel,
  isBusy,
  className,
  dark = false,
  onConfirm,
}: ConfirmButtonProps) {
  const [isAsking, setIsAsking] = useState(false);

  if (!isAsking) {
    return (
      <button type="button" onClick={() => setIsAsking(true)} className={className}>
        {label}
      </button>
    );
  }

  return (
    <div role="group" aria-label={question} className="space-y-2">
      <p className={`text-sm ${dark ? 'text-slate-300' : 'text-[#475569]'}`}>{question}</p>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          autoFocus
          disabled={isBusy}
          onClick={onConfirm}
          className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
            dark ? 'bg-mint text-ink hover:bg-[#5BE3B4]' : 'bg-[#142D4E] text-white hover:bg-[#1E416B]'
          }`}
        >
          {isBusy ? 'Saving...' : confirmLabel}
        </button>
        <button
          type="button"
          disabled={isBusy}
          onClick={() => setIsAsking(false)}
          className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition ${
            dark ? 'text-white hover:bg-white/10' : 'text-[#142D4E] hover:bg-[#E8EDF4]'
          }`}
        >
          {keepLabel}
        </button>
      </div>
    </div>
  );
}

export default ConfirmButton;
