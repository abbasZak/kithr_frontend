import { useLeaveTypeForm } from '../hooks/useLeaveTypeForm';
import type { LeaveType } from '../types/leave';

interface LeaveTypeFormProps {
  onCreated: (leaveType: LeaveType) => void;
}

const inputClass =
  'w-full rounded-lg border border-[#CBD5E1] px-4 py-2.5 text-sm outline-none ' +
  'focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/10';
const labelClass = 'mb-2 block text-sm font-medium text-[#334155]';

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
      className="space-y-5 rounded-xl border border-[#E2E8F0] bg-white p-5"
    >
      <h2 id="leave-type-form-title" className="text-lg font-bold text-[#142D4E]">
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
          Description <span className="font-normal text-[#64748B]">(optional)</span>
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
        <label className="flex items-center gap-3 text-sm text-[#334155]">
          <input
            type="checkbox"
            checked={isPaid}
            onChange={(event) => setIsPaid(event.target.checked)}
            className="h-4 w-4 accent-[#0B7A53]"
          />
          Paid leave
        </label>
        <label className="flex items-center gap-3 text-sm text-[#334155]">
          <input
            type="checkbox"
            checked={isActive}
            onChange={(event) => setIsActive(event.target.checked)}
            className="h-4 w-4 accent-[#0B7A53]"
          />
          Active
        </label>
      </div>

      {submitError && <p role="alert" className="text-sm text-red-700">{submitError}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-[#142D4E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1E416B] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSubmitting ? 'Adding...' : 'Add leave type'}
      </button>
    </form>
  );
}

export default LeaveTypeForm;
