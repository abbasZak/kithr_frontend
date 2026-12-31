import { buttonClass, inputClass, labelClass } from '@/components/ui/styles.ts';
import { useLeaveTypeForm } from '../hooks/useLeaveTypeForm';
import type { LeaveType } from '../types/leave';

interface LeaveTypeFormProps {
  onCreated: (leaveType: LeaveType) => void;
}

function LeaveTypeForm({ onCreated }: LeaveTypeFormProps) {
  const {
    name,
    setName,
    description,
    setDescription,
    daysAllowed,
    setDaysAllowed,
    isPaid,
    setIsPaid,
    isActive,
    setIsActive,
    isSubmitting,
    submitError,
    handleSubmit,
  } = useLeaveTypeForm({ onCreated });

  return (
    <form
      onSubmit={handleSubmit}
      aria-labelledby="leave-type-form-title"
      className="space-y-5 panel p-5"
    >
      <h2 id="leave-type-form-title" className="text-lg font-bold text-ink">
        Add a leave type
      </h2>

      <div>
        <label htmlFor="leave-type-name" className={labelClass}>Name</label>
        <input
          id="leave-type-name"
          type="text"
          required
          pattern=".*\S.*"
          title="Enter a name"
          maxLength={200}
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="e.g. Study leave"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="leave-type-days" className={labelClass}>Days allowed per year</label>
        <input
          id="leave-type-days"
          type="number"
          required
          min={1}
          max={365}
          step={1}
          value={daysAllowed}
          onChange={(event) => setDaysAllowed(event.target.value)}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="leave-type-description" className={labelClass}>
          Description <span className="font-normal text-muted">(optional)</span>
        </label>
        <textarea
          id="leave-type-description"
          rows={3}
          maxLength={200}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="When should someone use this?"
          className={`${inputClass} resize-none`}
        />
      </div>

      <div className="space-y-3">
        <label className="flex items-center gap-3 text-sm text-body">
          <input
            type="checkbox"
            checked={isPaid}
            onChange={(event) => setIsPaid(event.target.checked)}
            className="h-4 w-4 accent-leaf"
          />
          Paid leave
        </label>
        <label className="flex items-center gap-3 text-sm text-body">
          <input
            type="checkbox"
            checked={isActive}
            onChange={(event) => setIsActive(event.target.checked)}
            className="h-4 w-4 accent-leaf"
          />
          Active
        </label>
      </div>

      {submitError && <p role="alert" className="text-sm text-red-700">{submitError}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className={`${buttonClass('primary')} w-full`}
      >
        {isSubmitting ? 'Adding...' : 'Add leave type'}
      </button>
    </form>
  );
}

export default LeaveTypeForm;
