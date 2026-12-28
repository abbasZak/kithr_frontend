import { ArrowRight } from 'lucide-react';
import SidePanel from '../../employees/components/SidePanel';
import { useLeaveReview } from '../hooks/useLeaveReview';
import type { LeaveRequest, LeaveType } from '../types/leave';
import { findAlsoAway, getAllowance } from '../utils/leaveCalendar';
import { formatDate, formatDateRange, formatDays, parseDate } from '../utils/leaveFormat';
import LeaveAllowance from './LeaveAllowance';
import LeaveStatusBadge from './LeaveStatusBadge';

interface LeaveRequestPanelProps {
  request: LeaveRequest;
  requests: LeaveRequest[];
  leaveTypes: LeaveType[];
  onClose: () => void;
  onReviewed: (request: LeaveRequest) => void;
}

const secondaryButtonClass =
  'flex-1 rounded-lg border border-[#CBD5E1] px-5 py-3 text-sm font-semibold text-[#334155] ' +
  'transition hover:bg-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-50';

function LeaveDay({ label, day }: { label: string; day: string }) {
  const date = parseDate(day);

  return (
    <div>
      <p className="text-xs text-slate-300">{label}</p>
      <p className="mt-1 text-4xl font-bold leading-none tabular-nums text-white">
        {date.getDate()}
      </p>
      <p className="mt-2 text-sm font-medium text-white">
        {date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
      </p>
      <p className="text-sm text-slate-300">
        {date.toLocaleDateString('en-US', { weekday: 'long' })}
      </p>
    </div>
  );
}

function LeaveRequestPanel({
  request,
  requests,
  leaveTypes,
  onClose,
  onReviewed,
}: LeaveRequestPanelProps) {
  const {
    isRejecting,
    toggleRejecting,
    rejectionReason,
    setRejectionReason,
    isSubmitting,
    submitError,
    handleApprove,
    handleReject,
  } = useLeaveReview({ request, onReviewed });

  const allowance = getAllowance(request, requests, leaveTypes);
  const alsoAway = findAlsoAway(request, requests);

  return (
    <SidePanel
      name={request.employee_name}
      department={request.department_name}
      onClose={onClose}
      closeOnBackdrop={!isRejecting}
      highlight={
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
          <LeaveDay label="First day" day={request.start_date} />
          <div className="flex flex-col items-center gap-1 text-[#2FD39A]">
            <span className="whitespace-nowrap text-sm font-semibold">
              {formatDays(request.total_days)}
            </span>
            <ArrowRight size={22} aria-hidden="true" />
          </div>
          <div className="justify-self-end">
            <LeaveDay label="Last day" day={request.end_date} />
          </div>
        </div>
      }
      footer={
        request.status === 'pending' && (
          <>
            {submitError && (
              <p role="alert" className="mb-4 text-sm text-red-700">{submitError}</p>
            )}

            {isRejecting ? (
              <form onSubmit={handleReject}>
                <label
                  htmlFor="leave-rejection-reason"
                  className="mb-2 block text-sm font-semibold text-[#142D4E]"
                >
                  Why are you rejecting this request?
                </label>
                <textarea
                  id="leave-rejection-reason"
                  rows={3}
                  required
                  maxLength={200}
                  autoFocus
                  value={rejectionReason}
                  onChange={(event) => setRejectionReason(event.target.value)}
                  className="w-full resize-none rounded-lg border border-[#CBD5E1] px-4 py-3 text-sm outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/10"
                />
                <div className="mt-3 flex gap-3">
                  <button
                    type="button"
                    onClick={() => toggleRejecting(false)}
                    disabled={isSubmitting}
                    className={secondaryButtonClass}
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isSubmitting ? 'Rejecting...' : 'Reject request'}
                  </button>
                </div>
              </form>
            ) : (
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => toggleRejecting(true)}
                  disabled={isSubmitting}
                  className={secondaryButtonClass}
                >
                  Reject
                </button>
                <button
                  type="button"
                  onClick={handleApprove}
                  disabled={isSubmitting}
                  className="flex-1 rounded-lg bg-[#0B7A53] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#096645] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isSubmitting ? 'Approving...' : 'Approve'}
                </button>
              </div>
            )}
          </>
        )
      }
    >
      <section>
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-semibold text-[#142D4E]">{request.leave_type_name}</h3>
          <LeaveStatusBadge status={request.status} />
        </div>
        <p className="mt-2 break-words leading-7 text-[#334155]">
          {request.reason || 'No reason was given.'}
        </p>
        <p className="mt-2 text-sm text-[#64748B]">
          Requested on {formatDate(request.created_at)}
        </p>
      </section>
      {request.reviewed_at && (
        <section className="rounded-lg bg-[#F6F8FB] px-4 py-3">
          <p className="text-sm font-semibold text-[#142D4E]">
            {request.status === 'rejected' ? 'Rejected' : 'Reviewed'}
            {request.reviewed_by_name && ` by ${request.reviewed_by_name}`} on{' '}
            {formatDate(request.reviewed_at)}
          </p>
          {request.rejection_reason && (
            <p className="mt-1 break-words text-sm leading-6 text-[#475569]">
              {request.rejection_reason}
            </p>
          )}
        </section>
      )}
      {allowance && <LeaveAllowance request={request} allowance={allowance} />}
      <section>
        <h3 className="text-sm font-semibold text-[#142D4E]">Also away on these dates</h3>
        {alsoAway.length === 0 ? (
          <p className="mt-2 text-sm text-[#64748B]">
            Nobody else has approved leave on these dates.
          </p>
        ) : (
          <ul className="mt-2 divide-y divide-[#EEF2F6]">
            {alsoAway.map((other) => (
              <li key={other.id} className="flex items-center justify-between gap-4 py-2.5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-[#142D4E]">
                    {other.employee_name}
                  </p>
                  <p className="truncate text-xs text-[#64748B]">
                    {other.department_name ?? 'No department'}
                  </p>
                </div>
                <p className="shrink-0 text-sm text-[#475569]">
                  {formatDateRange(other.start_date, other.end_date)}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </SidePanel>
  );
}

export default LeaveRequestPanel;
