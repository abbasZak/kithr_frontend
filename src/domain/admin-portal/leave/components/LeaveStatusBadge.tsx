import type { LeaveStatus } from '../types/leave';
import { statusLabels } from '../utils/leaveFormat';

const statusStyles: Record<LeaveStatus, string> = {
  pending: 'bg-amber-50 text-amber-700',
  approved: 'bg-emerald-50 text-emerald-700',
  rejected: 'bg-red-50 text-red-700',
  cancelled: 'bg-slate-100 text-slate-600',
};

function LeaveStatusBadge({ status }: { status: LeaveStatus }) {
  return (
    <span
      className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${statusStyles[status]}`}
    >
      {statusLabels[status]}
    </span>
  );
}

export default LeaveStatusBadge;
