import type { LeaveType } from '../types/leave';

function LeaveTypeList({ leaveTypes }: { leaveTypes: LeaveType[] }) {
  if (leaveTypes.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-[#CBD5E1] px-5 py-12 text-center text-sm text-[#64748B]">
        No leave types yet. Add the first one so employees can request leave.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-[#EEF2F6] rounded-xl border border-[#E2E8F0] bg-white">
      {leaveTypes.map((type) => (
        <li key={type.id} className="flex items-center gap-5 px-5 py-4">
          <p className="w-14 shrink-0 text-center text-[#142D4E]">
            <span className="block text-2xl font-bold leading-none tabular-nums">
              {type.days_allowed ?? '–'}
            </span>
            <span className="mt-1 block text-xs text-[#64748B]">
              {type.days_allowed === 1 ? 'day' : 'days'}
            </span>
          </p>

          <div className="min-w-0 flex-1">
            <p className="break-words font-semibold text-[#142D4E]">{type.name}</p>
            {type.description && (
              <p className="mt-0.5 break-words text-sm leading-6 text-[#64748B]">
                {type.description}
              </p>
            )}
          </div>

          <p className="shrink-0 text-right text-sm text-[#475569]">
            {type.is_paid ? 'Paid' : 'Unpaid'}
            {!type.is_active && <span className="block text-xs text-[#64748B]">Inactive</span>}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default LeaveTypeList;
