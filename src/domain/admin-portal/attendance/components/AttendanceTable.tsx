import Avatar from '@/components/ui/Avatar.tsx';
import { buttonClass } from '@/components/ui/styles.ts';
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
      <p className="px-5 py-12 text-center text-sm text-muted" role="status">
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
          <tr className="border-b border-line text-xs font-semibold text-muted">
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

        <tbody className="divide-y divide-line">
          {records.map((record) => {
            const worked = getWorkedMinutes(record, isToday);

            return (
              <tr
                key={record.employee_id}
                onClick={() => onView(record)}
                className="cursor-pointer transition-colors hover:bg-canvas"
              >
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <Avatar name={record.employee_name} />
                    <div>
                      <p className="text-sm font-semibold text-ink">{record.employee_name}</p>
                      <p className="mt-0.5 text-xs text-muted">
                        {record.department_name ?? 'No department'}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <WorkdayBar record={record} range={range} isToday={isToday} />
                </td>
                <td className="whitespace-nowrap px-5 py-3.5">
                  <p className="text-sm font-medium tabular-nums text-ink">
                    {record.check_in
                      ? `${formatTime(record.check_in)}${record.check_out ? ` – ${formatTime(record.check_out)}` : ''}`
                      : '—'}
                  </p>
                  <p className="mt-0.5 text-xs text-muted">{getPresence(record, isToday)}</p>
                </td>
                <td className="whitespace-nowrap px-5 py-3.5 text-sm font-semibold tabular-nums text-ink">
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
                    className={buttonClass('secondary')}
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
