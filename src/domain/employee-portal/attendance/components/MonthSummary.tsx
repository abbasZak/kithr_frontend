import { formatDuration } from '../../../admin-portal/attendance/utils/attendanceFormat';
import type { MyAttendance } from '../types/attendance';
import { summarizeMonth } from '../utils/month';

function MonthSummary({ records, today }: { records: MyAttendance[]; today: string }) {
  const { days, onTime, late, minutes } = summarizeMonth(records, today);
  const items = [
    { label: 'Days attended', value: days },
    { label: 'On time', value: onTime },
    { label: 'Late', value: late },
    { label: 'Hours worked', value: formatDuration(minutes) },
  ];

  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
      {items.map(({ label, value }) => (
        <div key={label} className="flex flex-col-reverse justify-end">
          <dt className="mt-1 text-sm text-[#64748B]">{label}</dt>
          <dd className="text-2xl font-bold tabular-nums text-[#142D4E]">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default MonthSummary;
