import type { LeaveRequest } from '../types/leave';
import { formatDate, formatDateRange, formatDays, getInitials } from '../utils/leaveFormat';
import LeaveStatusBadge from './LeaveStatusBadge';

interface LeaveTableProps {
  requests: LeaveRequest[];
  isFiltering: boolean;
  onSelect: (request: LeaveRequest) => void;
}

function LeaveTable({ requests, isFiltering, onSelect }: LeaveTableProps) {
  if (requests.length === 0) {
    return (
      <p className="px-5 py-12 text-center text-sm text-[#64748B]" role="status">
        {isFiltering ? 'No leave requests match your filters.' : 'No leave requests yet.'}
      </p>
    );
  }

  return (
    <div className="relative overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-[#E2E8F0] text-xs font-semibold text-[#64748B]">
            <th className="px-5 py-3">Employee</th>
            <th className="px-5 py-3">Leave</th>
            <th className="px-5 py-3">Dates</th>
            <th className="px-5 py-3">Requested</th>
            <th className="px-5 py-3">Status</th>
            <th className="px-5 py-3"><span className="sr-only">Action</span></th>
          </tr>
        </thead>

        <tbody className="divide-y divide-[#EEF2F6]">
          {requests.map((request) => {
            const isPending = request.status === 'pending';

            return (
              <tr
                key={request.id}
                onClick={() => onSelect(request)}
                className="cursor-pointer transition-colors hover:bg-[#F8FAFC]"
              >
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E8EDF4] text-xs font-bold text-[#142D4E]"
                    >
                      {getInitials(request.employee_name)}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#142D4E]">
                        {request.employee_name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#64748B]">
                        {request.department_name ?? 'No department'}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4 text-sm text-[#334155]">{request.leave_type_name}</td>
                <td className="whitespace-nowrap px-5 py-4">
                  <p className="text-sm font-semibold text-[#142D4E]">
                    {formatDateRange(request.start_date, request.end_date)}
                  </p>
                  <p className="mt-0.5 text-xs text-[#64748B]">{formatDays(request.total_days)}</p>
                </td>
                <td className="whitespace-nowrap px-5 py-4 text-sm text-[#475569]">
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
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                      isPending
                        ? 'bg-[#142D4E] text-white hover:bg-[#1E416B]'
                        : 'text-[#142D4E] hover:bg-[#E8EDF4]'
                    }`}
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
