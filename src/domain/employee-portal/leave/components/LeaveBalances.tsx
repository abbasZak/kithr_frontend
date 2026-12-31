import { formatDays } from '../../../admin-portal/leave/utils/leaveFormat';
import type { LeaveBalance } from '../types/leave';

/* What is left of each leave type, with the used part of the allowance filled in. */
function LeaveBalances({ balances }: { balances: LeaveBalance[] }) {
  if (balances.length === 0) {
    return (
      <p className="text-sm text-[#64748B]">Your organization has not set up any leave types yet.</p>
    );
  }

  return (
    <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
      {balances.map(({ leave_type_id, leave_type_name, allocated_days, used_days, remaining_days }) => (
        <li key={leave_type_id}>
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="text-sm font-semibold text-[#142D4E]">{leave_type_name}</h3>
            <p className="whitespace-nowrap text-sm font-semibold text-[#0B7A53]">
              {remaining_days === null ? 'No limit' : `${formatDays(Math.max(0, remaining_days))} left`}
            </p>
          </div>
          {allocated_days !== null && (
            <div aria-hidden="true" className="mt-2.5 h-2 overflow-hidden rounded-full bg-[#E8EDF4]">
              <div
                className="animate-grow h-full rounded-full bg-leaf"
                style={{ width: `${Math.min(100, (used_days / Math.max(1, allocated_days)) * 100)}%` }}
              />
            </div>
          )}
          <p className="mt-2 text-xs text-[#64748B]">
            {allocated_days === null
              ? `${formatDays(used_days)} used`
              : `${used_days} of ${formatDays(allocated_days)} used`}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default LeaveBalances;
