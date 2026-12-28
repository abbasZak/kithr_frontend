import type { LeaveRequest } from '../types/leave';
import type { getAllowance } from '../utils/leaveCalendar';
import { formatDays } from '../utils/leaveFormat';

interface LeaveAllowanceProps {
  request: LeaveRequest;
  allowance: NonNullable<ReturnType<typeof getAllowance>>;
}

/* Days already taken, then the days in this request, against the yearly allowance. */
function LeaveAllowance({ request, allowance }: LeaveAllowanceProps) {
  const { allowed, used, year, remaining } = allowance;
  // Rejected and cancelled requests don't use any of the allowance
  const counts = request.status === 'pending' || request.status === 'approved';
  const left = counts ? remaining : allowed - used;
  const isOver = left < 0;
  // When the leave goes over, the bar covers everything taken instead of the allowance
  const scale = Math.max(allowed, used + (counts ? request.total_days : 0));

  return (
    <section>
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-sm font-semibold text-[#142D4E]">
          {request.leave_type_name} in {year}
        </h3>
        <p className={`text-sm font-semibold ${isOver ? 'text-red-700' : 'text-[#0B7A53]'}`}>
          {isOver ? `${formatDays(-left)} over` : `${formatDays(left)} left`}
        </p>
      </div>

      <div aria-hidden="true" className="mt-3 flex h-3 overflow-hidden rounded-full bg-[#E8EDF4]">
        <div className="bg-[#142D4E]" style={{ width: `${(used / scale) * 100}%` }} />
        {counts && (
          <div
            className={isOver ? 'bg-red-500' : 'bg-[#2FB886]'}
            style={{ width: `${(request.total_days / scale) * 100}%` }}
          />
        )}
      </div>

      <p className="mt-2 text-sm text-[#64748B]">
        {formatDays(used)} already approved
        {counts && `, ${request.total_days} in this request`}, {allowed} allowed.
      </p>
    </section>
  );
}

export default LeaveAllowance;
