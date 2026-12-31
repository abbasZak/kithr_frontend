import SearchField from '@/components/ui/SearchField.tsx';
import Tabs from '@/components/ui/Tabs.tsx';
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
    <div className="flex flex-col gap-4 border-b border-line p-4 xl:flex-row xl:items-center xl:justify-between">
      <Tabs
        label="Filter by status"
        value={status}
        options={filters.map((filter) => ({ ...filter, count: counts[filter.value] }))}
        onChange={onStatusChange}
      />
      <SearchField
        value={search}
        onChange={onSearchChange}
        label="Search by employee, department or leave type"
        placeholder="Employee, department or type"
      />
    </div>
  );
}

export default LeaveToolbar;
