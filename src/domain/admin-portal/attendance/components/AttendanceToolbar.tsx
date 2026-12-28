import { Download, Search } from 'lucide-react';
import type { ArrivalFilter } from '../hooks/useAttendance.ts';
import { arrivalLabels } from '../utils/attendanceDay.ts';

interface AttendanceToolbarProps {
  counts: Record<ArrivalFilter, number>;
  arrival: ArrivalFilter;
  search: string;
  canExport: boolean;
  onArrivalChange: (arrival: ArrivalFilter) => void;
  onSearchChange: (search: string) => void;
  onExport: () => void;
}

const filters: { value: ArrivalFilter; label: string }[] = [
  { value: 'all', label: 'Everyone' },
  { value: 'on-time', label: arrivalLabels['on-time'] },
  { value: 'late', label: arrivalLabels.late },
  { value: 'absent', label: arrivalLabels.absent },
];

function AttendanceToolbar({
  counts,
  arrival,
  search,
  canExport,
  onArrivalChange,
  onSearchChange,
  onExport,
}: AttendanceToolbarProps) {
  return (
    <div className="flex flex-col gap-4 border-b border-[#E2E8F0] p-4 xl:flex-row xl:items-center xl:justify-between">
      <div role="group" aria-label="Filter by arrival" className="flex flex-wrap gap-1">
        {filters.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={arrival === value}
            onClick={() => onArrivalChange(value)}
            className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
              arrival === value
                ? 'bg-[#142D4E] text-white'
                : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#142D4E]'
            }`}
          >
            {label}
            <span
              className={`ml-2 tabular-nums ${arrival === value ? 'text-slate-300' : 'text-[#64748B]'}`}
            >
              {counts[value]}
            </span>
          </button>
        ))}
      </div>

      <div className="flex gap-3">
        <div className="relative min-w-0 flex-1 xl:w-72">
          <Search
            size={18}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]"
          />
          <input
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            aria-label="Search by employee or department"
            placeholder="Employee or department"
            className="w-full rounded-lg border border-[#E2E8F0] py-2 pl-10 pr-4 text-sm outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/10"
          />
        </div>
        <button
          type="button"
          onClick={onExport}
          disabled={!canExport}
          className="flex items-center gap-2 rounded-lg border border-[#CBD5E1] px-4 py-2 text-sm font-medium text-[#142D4E] transition hover:bg-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Download size={16} aria-hidden="true" />
          Export
        </button>
      </div>
    </div>
  );
}

export default AttendanceToolbar;
