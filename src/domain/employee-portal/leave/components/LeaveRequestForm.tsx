import Modal from '../../../admin-portal/employees/components/Modal';
import LoadError from '../../../admin-portal/leave/components/LoadError';
import { formatDays } from '../../../admin-portal/leave/utils/leaveFormat';
import { useLeaveRequestForm } from '../hooks/useLeaveRequestForm';

interface LeaveRequestFormProps {
  onClose: () => void;
  onCreated: () => void;
}

const inputClass =
  'w-full rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm outline-none ' +
  'focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/10';
const labelClass = 'mb-2 block text-sm font-medium text-[#334155]';

function LeaveRequestForm({ onClose, onCreated }: LeaveRequestFormProps) {
  const {
    leaveTypes,
    typesError,
    reloadTypes,
    leaveTypeId,
    setLeaveTypeId,
    days,
    changeDays,
    daysError,
    startDate,
    changeStartDate,
    endDate,
    changeEndDate,
    reason,
    setReason,
    year,
    totalDays,
    remaining,
    isSubmitting,
    submitError,
    handleSubmit,
  } = useLeaveRequestForm(onCreated);

  return (
    <Modal title="Request leave" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-5">
        {typesError && <LoadError message={typesError} onRetry={reloadTypes} />}

        <div>
          <label htmlFor="leave-type" className={labelClass}>Leave type</label>
          <select
            id="leave-type"
            required
            value={leaveTypeId}
            onChange={(event) => setLeaveTypeId(event.target.value)}
            className={inputClass}
          >
            <option value="">{leaveTypes ? 'Choose a leave type' : 'Loading...'}</option>
            {leaveTypes?.map((type) => (
              <option key={type.leave_type_id} value={type.leave_type_id}>
                {type.leave_type_name}
              </option>
            ))}
          </select>
          {leaveTypes?.length === 0 && (
            <p className="mt-2 text-sm text-[#64748B]">
              Your organization has not set up any leave types yet.
            </p>
          )}
        </div>

        <div>
          <label htmlFor="leave-days" className={labelClass}>Number of days</label>
          <input
            id="leave-days"
            type="number"
            required
            min={1}
            step={1}
            value={days}
            onChange={(event) => changeDays(event.target.value)}
            aria-invalid={Boolean(daysError)}
            aria-describedby="leave-days-help"
            className={`${inputClass} ${daysError ? 'border-red-500' : ''}`}
          />
          <p
            id="leave-days-help"
            role={daysError ? 'alert' : undefined}
            className={`mt-2 text-sm ${daysError ? 'text-red-700' : 'text-[#64748B]'}`}
          >
            {daysError || 'Working days only. Weekends are not counted.'}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="leave-start" className={labelClass}>First day</label>
            <input
              id="leave-start"
              type="date"
              required
              value={startDate}
              onChange={(event) => changeStartDate(event.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="leave-end" className={labelClass}>Last day</label>
            <input
              id="leave-end"
              type="date"
              required
              min={startDate || undefined}
              value={endDate}
              onChange={(event) => changeEndDate(event.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="leave-reason" className={labelClass}>Reason</label>
          <textarea
            id="leave-reason"
            required
            rows={3}
            maxLength={200}
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            className={`${inputClass} resize-none`}
          />
        </div>

        {totalDays !== null && !daysError && (
          <p
            role="status"
            className={`rounded-lg px-4 py-3 text-sm ${
              totalDays === 0 ? 'bg-red-50 text-red-700' : 'bg-[#F1F5F9] text-[#334155]'
            }`}
          >
            {totalDays === 0 ? (
              'These dates are on a weekend, so no leave is needed.'
            ) : (
              <>
                <strong>{formatDays(totalDays)}</strong> of leave, weekends not counted.
                {remaining !== null && ` You have ${formatDays(Math.max(0, remaining))} left in ${year}.`}
              </>
            )}
          </p>
        )}

        {submitError && <p role="alert" className="text-sm text-red-700">{submitError}</p>}

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-5 py-3 text-sm font-medium text-[#142D4E] transition hover:bg-[#E8EDF4]"
          >
            Close
          </button>
          <button
            type="submit"
            disabled={isSubmitting || Boolean(daysError) || totalDays === 0}
            className="rounded-lg bg-[#142D4E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1E416B] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? 'Sending...' : 'Send request'}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default LeaveRequestForm;
