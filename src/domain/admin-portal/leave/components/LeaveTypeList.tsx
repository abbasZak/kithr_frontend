import type { LeaveType } from '../types/leave';

function LeaveTypeList({ leaveTypes }: { leaveTypes: LeaveType[] }) {
  if (leaveTypes.length === 0) {
    return (
      <p className="panel px-5 py-12 text-center text-sm text-muted">
        No leave types yet. Add the first one so employees can request leave.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-line panel">
      {leaveTypes.map((type) => (
        <li key={type.id} className="flex items-center gap-5 px-5 py-4">
          <p className="w-14 shrink-0 text-center text-ink">
            <span className="block text-2xl font-bold leading-none tabular-nums">
              {type.days_allowed ?? '–'}
            </span>
            <span className="mt-1 block text-xs text-muted">
              {type.days_allowed === 1 ? 'day' : 'days'}
            </span>
          </p>

          <div className="min-w-0 flex-1">
            <p className="break-words font-semibold text-ink">{type.name}</p>
            {type.description && (
              <p className="mt-0.5 break-words text-sm leading-6 text-muted">
                {type.description}
              </p>
            )}
          </div>

          <p className="shrink-0 text-right text-sm text-body">
            {type.is_paid ? 'Paid' : 'Unpaid'}
            {!type.is_active && <span className="block text-xs text-muted">Inactive</span>}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default LeaveTypeList;
