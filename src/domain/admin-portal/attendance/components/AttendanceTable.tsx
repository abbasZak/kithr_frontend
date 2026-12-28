import { getInitials } from '../../leave/utils/leaveFormat.ts';
import type { Attendance } from '../types/AttendanceType.ts';
import {
  getArrival,
  getPresence,
  getWorkedMinutes,
  toPercent,
  type DayRange,
} from '../utils/attendanceDay.ts';
import { formatDuration, formatHour, formatTime } from '../utils/attendanceFormat.ts';
import ArrivalBadge from './ArrivalBadge';
import WorkdayBar from './WorkdayBar';

interface AttendanceTableProps {
  records: Attendance[];
  range: DayRange;
  isToday: boolean;
  isFiltering: boolean;
  onView: (record: Attendance) => void;
}

function AttendanceTable({ records, range, isToday, isFiltering, onView }: AttendanceTableProps) {
  if (records.length === 0) {
    return (
      <p className="px-5 py-12 text-center text-sm text-[#64748B]" role="status">
        {isFiltering ? 'No employees match your filters.' : 'No employees yet.'}
      </p>
    );
  }

  const hours: number[] = [];
  for (let minutes = range.start; minutes <= range.end; minutes += 60) {
    // Label 9:00 and every third hour from it
    if ((minutes / 60) % 3 === 0) hours.push(minutes);
  }

  return (
    <div className="relative overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-[#E2E8F0] text-xs font-semibold text-[#64748B]">
            <th className="min-w-[220px] px-5 py-3">Employee</th>
            <th className="w-2/5 min-w-[280px] px-5 py-3">
              <span className="sr-only">Workday</span>
              <div aria-hidden="true" className="relative h-4 font-medium tabular-nums">
                {hours.map((minutes) => (
                  <span
                    key={minutes}
                    className="absolute -translate-x-1/2"
                    style={{ left: `${toPercent(minutes, range)}%` }}
                  >
                    {formatHour(minutes)}
                  </span>
                ))}
              </div>
            </th>
            <th className="px-5 py-3">In and out</th>
            <th className="px-5 py-3">Hours</th>
            <th className="px-5 py-3">Arrival</th>
            <th className="px-5 py-3"><span className="sr-only">Action</span></th>
          </tr>
        </thead>

        <tbody className="divide-y divide-[#EEF2F6]">
          {records.map((record) => {
            const worked = getWorkedMinutes(record, isToday);

            return (
              <tr
                key={record.employee_id}
                onClick={() => onView(record)}
                className="cursor-pointer transition-colors hover:bg-[#F8FAFC]"
              >
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E8EDF4] text-xs font-bold text-[#142D4E]"
                    >
                      {getInitials(record.employee_name)}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#142D4E]">{record.employee_name}</p>
                      <p className="mt-0.5 text-xs text-[#64748B]">
                        {record.department_name ?? 'No department'}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <WorkdayBar record={record} range={range} isToday={isToday} />
                </td>
                <td className="whitespace-nowrap px-5 py-3.5">
                  <p className="text-sm font-medium tabular-nums text-[#142D4E]">
                    {record.check_in
                      ? `${formatTime(record.check_in)}${record.check_out ? ` – ${formatTime(record.check_out)}` : ''}`
                      : '—'}
                  </p>
                  <p className="mt-0.5 text-xs text-[#64748B]">{getPresence(record, isToday)}</p>
                </td>
                <td className="whitespace-nowrap px-5 py-3.5 text-sm font-semibold tabular-nums text-[#142D4E]">
                  {worked === null ? '—' : formatDuration(worked)}
                </td>
                <td className="px-5 py-3.5">
                  <ArrivalBadge arrival={getArrival(record)} />
                </td>
                <td className="px-5 py-3.5 text-right">
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      onView(record);
                    }}
                    aria-label={`View ${record.employee_name} attendance`}
                    className="rounded-lg px-4 py-2 text-sm font-medium text-[#142D4E] transition hover:bg-[#E8EDF4]"
                  >
                    View
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default AttendanceTable;
