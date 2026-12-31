import { ArrowRight } from 'lucide-react';
import { buttonClass, inputClass } from '@/components/ui/styles.ts';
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
  canReview: boolean;
  onClose: () => void;
  onReviewed: (request: LeaveRequest) => void;
}

function LeaveDay({ label, day }: { label: string; day: string }) {
  const date = parseDate(day);

  return (
    <div>
      <p className="text-xs text-emerald-100">{label}</p>
      <p className="mt-1 text-4xl font-bold leading-none tabular-nums text-white">
        {date.getDate()}
      </p>
      <p className="mt-2 text-sm font-medium text-white">
        {date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
      </p>
      <p className="text-sm text-emerald-100">
        {date.toLocaleDateString('en-US', { weekday: 'long' })}
      </p>
    </div>
  );
}

function LeaveRequestPanel({
  request,
  requests,
  leaveTypes,
  canReview,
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
          <div className="flex flex-col items-center gap-1 text-mint">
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
        canReview && request.status === 'pending' && (
          <>
            {submitError && (
              <p role="alert" className="mb-4 text-sm text-red-700">{submitError}</p>
            )}

            {isRejecting ? (
              <form onSubmit={handleReject}>
                <label
                  htmlFor="leave-rejection-reason"
                  className="mb-2 block text-sm font-semibold text-ink"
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
                  className={`${inputClass} resize-none`}
                />
                <div className="mt-3 flex gap-3">
                  <button
                    type="button"
                    onClick={() => toggleRejecting(false)}
                    disabled={isSubmitting}
                    className={`${buttonClass('secondary')} flex-1`}
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`${buttonClass('danger')} flex-1`}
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
                  className={`${buttonClass('secondary')} flex-1`}
                >
                  Reject
                </button>
                <button
                  type="button"
                  onClick={handleApprove}
                  disabled={isSubmitting}
                  className={`${buttonClass('primary')} flex-1`}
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
          <h3 className="font-semibold text-ink">{request.leave_type_name}</h3>
          <LeaveStatusBadge status={request.status} />
        </div>
        <p className="mt-2 break-words leading-7 text-body">
          {request.reason || 'No reason was given.'}
        </p>
        <p className="mt-2 text-sm text-muted">
          Requested on {formatDate(request.created_at)}
        </p>
      </section>
      {request.reviewed_at && (
        <section className="rounded-lg bg-canvas px-4 py-3">
          <p className="text-sm font-semibold text-ink">
            {request.status === 'rejected' ? 'Rejected' : 'Reviewed'}
            {request.reviewed_by_name && ` by ${request.reviewed_by_name}`} on{' '}
            {formatDate(request.reviewed_at)}
          </p>
          {request.rejection_reason && (
            <p className="mt-1 break-words text-sm leading-6 text-body">
              {request.rejection_reason}
            </p>
          )}
        </section>
      )}
      {allowance && <LeaveAllowance request={request} allowance={allowance} />}
      <section>
        <h3 className="text-sm font-semibold text-ink">Also away on these dates</h3>
        {alsoAway.length === 0 ? (
          <p className="mt-2 text-sm text-muted">
            Nobody else has approved leave on these dates.
          </p>
        ) : (
          <ul className="mt-2 divide-y divide-line">
            {alsoAway.map((other) => (
              <li key={other.id} className="flex items-center justify-between gap-4 py-2.5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-ink">
                    {other.employee_name}
                  </p>
                  <p className="truncate text-xs text-muted">
                    {other.department_name ?? 'No department'}
                  </p>
                </div>
                <p className="shrink-0 text-sm text-body">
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
