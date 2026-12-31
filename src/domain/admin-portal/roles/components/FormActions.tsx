import { buttonClass } from '@/components/ui/styles.ts';

interface FormActionsProps {
  error: string;
  isBusy: boolean;
  label: string;
  busyLabel: string;
  onCancel: () => void;
  /* Leave out to submit the form around it. */
  onDelete?: () => void;
}

function FormActions({ error, isBusy, label, busyLabel, onCancel, onDelete }: FormActionsProps) {
  return (
    <>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}

      <div className="flex justify-end gap-3 border-t border-line pt-5">
        <button
          type="button"
          onClick={onCancel}
          className={buttonClass('secondary')}
        >
          Cancel
        </button>
        <button
          type={onDelete ? 'button' : 'submit'}
          onClick={onDelete}
          disabled={isBusy}
          className={buttonClass(onDelete ? 'danger' : 'primary')}
        >
          {isBusy ? busyLabel : label}
        </button>
      </div>
    </>
  );
}

export default FormActions;
