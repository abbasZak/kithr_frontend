import { Search } from 'lucide-react';
import type { StatusFilter } from '../hooks/useLeaveRequests';
import { statusLabels } from '../utils/leaveFormat';

interface LeaveToolbarProps {
  counts: Record<StatusFilter, number>;
  status: StatusFilter;
  search: string;
  onStatusChange: (status: StatusFilter) => void;
  onSearchChange: (search: string) => void;
}

const filters: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: statusLabels.pending },
  { value: 'approved', label: statusLabels.approved },
  { value: 'rejected', label: statusLabels.rejected },
  { value: 'cancelled', label: statusLabels.cancelled },
];

function LeaveToolbar({
  counts,
  status,
  search,
  onStatusChange,
  onSearchChange,
}: LeaveToolbarProps) {
  return (
    <div className="flex flex-col gap-4 border-b border-[#E2E8F0] p-4 xl:flex-row xl:items-center xl:justify-between">
      <div role="group" aria-label="Filter by status" className="flex flex-wrap gap-1">
        {filters.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={status === value}
            onClick={() => onStatusChange(value)}
            className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
              status === value
                ? 'bg-[#142D4E] text-white'
                : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#142D4E]'
            }`}
          >
            {label}
            <span
              className={`ml-2 tabular-nums ${status === value ? 'text-slate-300' : 'text-[#64748B]'}`}
            >
              {counts[value]}
            </span>
          </button>
        ))}
      </div>

      <div className="relative w-full xl:max-w-xs">
        <Search
          size={18}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]"
        />
        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          aria-label="Search by employee, department or leave type"
          placeholder="Employee, department or type"
          className="w-full rounded-lg border border-[#E2E8F0] py-2 pl-10 pr-4 text-sm outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/10"
        />
      </div>
    </div>
  );
}

export default LeaveToolbar;
