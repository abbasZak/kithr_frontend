import Avatar from '@/components/ui/Avatar.tsx';
import { buttonClass } from '@/components/ui/styles.ts';
import type { LeaveRequest } from '../types/leave';
import { formatDate, formatDateRange, formatDays } from '../utils/leaveFormat';
import LeaveStatusBadge from './LeaveStatusBadge';

interface LeaveTableProps {
  requests: LeaveRequest[];
  isFiltering: boolean;
  onSelect: (request: LeaveRequest) => void;
}

function LeaveTable({ requests, isFiltering, onSelect }: LeaveTableProps) {
  if (requests.length === 0) {
    return (
      <p className="px-5 py-12 text-center text-sm text-muted" role="status">
        {isFiltering ? 'No leave requests match your filters.' : 'No leave requests yet.'}
      </p>
    );
  }

  return (
    <div className="relative overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-line text-xs font-semibold text-muted">
            <th className="px-5 py-3">Employee</th>
            <th className="px-5 py-3">Leave</th>
            <th className="px-5 py-3">Dates</th>
            <th className="px-5 py-3">Requested</th>
            <th className="px-5 py-3">Status</th>
            <th className="px-5 py-3"><span className="sr-only">Action</span></th>
          </tr>
        </thead>

        <tbody className="divide-y divide-line">
          {requests.map((request) => {
            const isPending = request.status === 'pending';

            return (
              <tr
                key={request.id}
                onClick={() => onSelect(request)}
                className="cursor-pointer transition-colors hover:bg-canvas"
              >
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <Avatar name={request.employee_name} />
                    <div>
                      <p className="text-sm font-semibold text-ink">
                        {request.employee_name}
                      </p>
                      <p className="mt-0.5 text-xs text-muted">
                        {request.department_name ?? 'No department'}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4 text-sm text-body">{request.leave_type_name}</td>
                <td className="whitespace-nowrap px-5 py-4">
                  <p className="text-sm font-semibold text-ink">
                    {formatDateRange(request.start_date, request.end_date)}
                  </p>
                  <p className="mt-0.5 text-xs text-muted">{formatDays(request.total_days)}</p>
                </td>
                <td className="whitespace-nowrap px-5 py-4 text-sm text-body">
                  {formatDate(request.created_at)}
                </td>
                <td className="px-5 py-4">
                  <LeaveStatusBadge status={request.status} />
                </td>
                <td className="px-5 py-4 text-right">
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      onSelect(request);
                    }}
                    aria-label={`${isPending ? 'Review' : 'View'} leave request for ${request.employee_name}`}
                    className={buttonClass(isPending ? 'primary' : 'secondary')}
                  >
                    {isPending ? 'Review' : 'View'}
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default LeaveTable;
