
import { Search, CalendarDays, Filter } from 'lucide-react';

interface AttendanceFiltersProps {
  search: string;
  date: string;
  maxDate: string;
  status: string;
  onSearchChange: (search: string) => void;
  onDateChange: (date: string) => void;
  onStatusChange: (status: string) => void;
}

export function AttendanceFilters({
  search,
  date,
  maxDate,
  status,
  onSearchChange,
  onDateChange,
  onStatusChange,
}: AttendanceFiltersProps) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-[#E2E8F0] bg-white p-5 lg:flex-row lg:items-center lg:justify-between">

      {/* Search */}
      <div className="relative w-full lg:max-w-sm">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]"
        />

        <input
          type="text"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          aria-label="Search employee"
          placeholder="Search employee..."
          className="w-full rounded-lg border border-[#E2E8F0] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#0D9488]"
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">

        {/* Date */}
        <div className="flex items-center gap-2 rounded-lg border border-[#E2E8F0] px-3 py-2.5">
          <CalendarDays size={18} className="text-[#64748B]" />

          <input
            type="date"
            value={date}
            max={maxDate}
            onChange={(event) => onDateChange(event.target.value)}
            aria-label="Attendance date"
            required
            className="text-sm text-[#334155] outline-none"
          />
        </div>

        {/* Status Filter */}
        <div className="flex items-center gap-2 rounded-lg border border-[#E2E8F0] px-3 py-2.5">
          <Filter size={18} className="text-[#64748B]" />

          <select
            value={status}
            onChange={(event) => onStatusChange(event.target.value)}
            aria-label="Filter by status"
            className="bg-transparent text-sm text-[#334155] outline-none"
          >
            <option value="all">All Status</option>
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
            <option value="Late">Late</option>
            <option value="Checked Out">Checked Out</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default AttendanceFilters;
