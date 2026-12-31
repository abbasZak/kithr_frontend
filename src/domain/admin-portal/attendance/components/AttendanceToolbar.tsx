import { Download } from 'lucide-react';
import SearchField from '@/components/ui/SearchField.tsx';
import Tabs from '@/components/ui/Tabs.tsx';
import { buttonClass } from '@/components/ui/styles.ts';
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
    <div className="flex flex-col gap-4 border-b border-line p-4 xl:flex-row xl:items-center xl:justify-between">
      <Tabs
        label="Filter by arrival"
        value={arrival}
        options={filters.map((filter) => ({ ...filter, count: counts[filter.value] }))}
        onChange={onArrivalChange}
      />

      <div className="flex gap-3">
        <SearchField
          value={search}
          onChange={onSearchChange}
          label="Search by employee or department"
          placeholder="Employee or department"
        />
        <button
          type="button"
          onClick={onExport}
          disabled={!canExport}
          className={buttonClass('secondary')}
        >
          <Download size={16} aria-hidden="true" />
          Export
        </button>
      </div>
    </div>
  );
}

export default AttendanceToolbar;
