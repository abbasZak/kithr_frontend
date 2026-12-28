import type { Arrival } from '../types/AttendanceType.ts';
import { arrivalLabels } from '../utils/attendanceDay.ts';

const arrivalStyles: Record<Arrival, string> = {
  'on-time': 'bg-emerald-50 text-emerald-700',
  late: 'bg-amber-50 text-amber-800',
  absent: 'bg-slate-100 text-slate-600',
};

function ArrivalBadge({ arrival }: { arrival: Arrival }) {
  return (
    <span
      className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${arrivalStyles[arrival]}`}
    >
      {arrivalLabels[arrival]}
    </span>
  );
}

export default ArrivalBadge;
