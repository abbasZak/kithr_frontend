import ArrivalBadge from '../../../admin-portal/attendance/components/ArrivalBadge';
import WorkdayBar from '../../../admin-portal/attendance/components/WorkdayBar';
import { getArrival, getWorkedMinutes } from '../../../admin-portal/attendance/utils/attendanceDay';
import { formatDuration, formatTime } from '../../../admin-portal/attendance/utils/attendanceFormat';
import { parseDate } from '../../../admin-portal/leave/utils/leaveFormat';
import type { MyAttendance } from '../types/attendance';
import { getMonthRange } from '../utils/month';

function MonthTable({ records, today }: { records: MyAttendance[]; today: string }) {
  if (records.length === 0) {
    return (
      <p className="px-5 py-12 text-center text-sm text-[#64748B]" role="status">
        No check-ins this month.
      </p>
    );
  }

  const range = getMonthRange(records, today);

  return (
    <div className="relative overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-[#E2E8F0] text-xs font-semibold text-[#64748B]">
            <th className="px-5 py-3">Day</th>
            <th className="px-5 py-3">Check in</th>
            <th className="px-5 py-3">Check out</th>
            <th aria-hidden="true" className="hidden w-1/3 px-5 py-3 md:table-cell" />
            <th className="px-5 py-3">Hours</th>
            <th className="px-5 py-3">Arrival</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#EEF2F6]">
          {records.map((record) => {
            const isToday = record.date === today;
            const worked = getWorkedMinutes(record, isToday);
            const missing = isToday ? 'Still in' : 'Not recorded';

            return (
              <tr key={record.id}>
                <td className="whitespace-nowrap px-5 py-3.5 text-sm font-semibold text-[#142D4E]">
                  {parseDate(record.date).toLocaleDateString('en-US', {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric',
                  })}
                </td>
                <td className="whitespace-nowrap px-5 py-3.5 text-sm tabular-nums text-[#334155]">
                  {formatTime(record.check_in)}
                </td>
                <td className="whitespace-nowrap px-5 py-3.5 text-sm tabular-nums text-[#334155]">
                  {record.check_out ? formatTime(record.check_out) : missing}
                </td>
                <td aria-hidden="true" className="hidden px-5 py-3.5 md:table-cell">
                  <WorkdayBar record={record} range={range} isToday={isToday} />
                </td>
                <td className="whitespace-nowrap px-5 py-3.5 text-sm tabular-nums text-[#334155]">
                  {worked === null ? '—' : formatDuration(worked)}
                </td>
                <td className="px-5 py-3.5">
                  <ArrivalBadge arrival={getArrival(record)} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default MonthTable;
