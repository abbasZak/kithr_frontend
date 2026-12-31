import { useState } from 'react';
import { toast } from 'sonner';
import { getErrorMessage } from '../../../admin-portal/employees/service/employeeService';
import LeaveStatusBadge from '../../../admin-portal/leave/components/LeaveStatusBadge';
import type { LeaveRequest } from '../../../admin-portal/leave/types/leave';
import {
  formatDate,
  formatDateRange,
  formatDays,
} from '../../../admin-portal/leave/utils/leaveFormat';
import ConfirmButton from '../../shared/components/ConfirmButton';
import { cancelMyLeaveRequest } from '../service/leaveService';

interface MyLeaveTableProps {
  requests: LeaveRequest[];
  onChanged: () => void;
}

function MyLeaveTable({ requests, onChanged }: MyLeaveTableProps) {
  const [cancellingId, setCancellingId] = useState<number | null>(null);

  const handleCancel = async (id: number) => {
    setCancellingId(id);
    try {
      await cancelMyLeaveRequest(id);
      toast.success('Your leave request was cancelled.');
    } catch (error) {
      toast.error(getErrorMessage(error, 'Unable to cancel this request. Please try again.'));
    } finally {
      setCancellingId(null);
      // After an error too: it may have been reviewed in the meantime
      onChanged();
    }
  };

  if (requests.length === 0) {
    return (
      <p className="px-5 py-12 text-center text-sm text-[#64748B]" role="status">
        You have not requested any leave yet.
      </p>
    );
  }

  return (
    <div className="relative overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-[#E2E8F0] text-xs font-semibold text-[#64748B]">
            <th className="px-5 py-3">Dates</th>
            <th className="px-5 py-3">Leave</th>
            <th className="px-5 py-3">Requested</th>
            <th className="px-5 py-3">Status</th>
            <th className="px-5 py-3"><span className="sr-only">Action</span></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#EEF2F6]">
          {requests.map((request) => (
            <tr key={request.id} className="align-top">
              <td className="whitespace-nowrap px-5 py-4">
                <p className="text-sm font-semibold text-[#142D4E]">
                  {formatDateRange(request.start_date, request.end_date)},{' '}
                  {request.end_date.slice(0, 4)}
                </p>
                <p className="mt-0.5 text-xs text-[#64748B]">{formatDays(request.total_days)}</p>
              </td>
              <td className="min-w-48 px-5 py-4">
                <p className="text-sm text-[#334155]">{request.leave_type_name}</p>
                <p className="mt-0.5 break-words text-xs text-[#64748B]">{request.reason}</p>
              </td>
              <td className="whitespace-nowrap px-5 py-4 text-sm text-[#475569]">
                {formatDate(request.created_at)}
              </td>
              <td className="px-5 py-4">
                <LeaveStatusBadge status={request.status} />
                {request.status === 'rejected' && request.rejection_reason && (
                  <p className="mt-2 min-w-40 break-words text-xs text-red-700">
                    {request.rejection_reason}
                  </p>
                )}
              </td>
              <td className="px-5 py-4">
                {request.status === 'pending' && (
                  <ConfirmButton
                    label="Cancel"
                    question="Cancel this request?"
                    confirmLabel="Yes, cancel"
                    keepLabel="Keep it"
                    isBusy={cancellingId === request.id}
                    className="rounded-lg px-4 py-2 text-sm font-medium text-[#142D4E] transition hover:bg-[#E8EDF4]"
                    onConfirm={() => handleCancel(request.id)}
                  />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MyLeaveTable;
