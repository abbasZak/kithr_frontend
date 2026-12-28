import SidePanel from '../../employees/components/SidePanel';
import { parseDate } from '../../leave/utils/leaveFormat.ts';
import type { Attendance } from '../types/AttendanceType.ts';
import {
  getArrival,
  getMinutesLate,
  getPresence,
  getWorkedMinutes,
  type DayRange,
} from '../utils/attendanceDay.ts';
import { formatDuration, formatHour, formatTime } from '../utils/attendanceFormat.ts';
import ArrivalBadge from './ArrivalBadge';
import WorkdayBar from './WorkdayBar';

interface AttendancePanelProps {
  record: Attendance;
  date: string;
  range: DayRange;
  isToday: boolean;
  onClose: () => void;
}

function PanelTime({ label, value }: { label: string; value: string | null }) {
  return (
    <div>
      <p className="text-xs text-slate-300">{label}</p>
      <p className="mt-1 whitespace-nowrap text-3xl font-bold leading-tight tabular-nums text-white">
        {value ? formatTime(value) : '—'}
      </p>
    </div>
  );
}

function AttendancePanel({ record, date, range, isToday, onClose }: AttendancePanelProps) {
  const arrival = getArrival(record);
  const worked = getWorkedMinutes(record, isToday);
  const minutesLate = getMinutesLate(record);

  const details = [
    { label: 'Status', value: getPresence(record, isToday) },
    {
      label: isToday && record.check_in && !record.check_out ? 'Hours so far' : 'Hours worked',
      value: worked === null ? 'Not available' : formatDuration(worked),
    },
    ...(arrival === 'late'
      ? [
          {
            label: 'Late by',
            value: minutesLate > 0 ? formatDuration(minutesLate) : 'Less than a minute',
          },
        ]
      : []),
  ];

  return (
    <SidePanel
      name={record.employee_name}
      department={record.department_name}
      onClose={onClose}
      highlight={
        <div className="grid grid-cols-2 gap-4">
          <PanelTime label="Checked in" value={record.check_in} />
          <PanelTime label="Checked out" value={record.check_out} />
        </div>
      }
    >
      <section>
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-semibold text-[#142D4E]">
            {parseDate(date).toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            })}
          </h3>
          <ArrivalBadge arrival={arrival} />
        </div>

        <div className="mt-5">
          <WorkdayBar record={record} range={range} isToday={isToday} />
          <div className="mt-1 flex justify-between text-xs tabular-nums text-[#64748B]">
            <span>{formatHour(range.start)}</span>
            <span>{formatHour(range.end)}</span>
          </div>
        </div>
      </section>

      <dl className="divide-y divide-[#EEF2F6] border-y border-[#EEF2F6]">
        {details.map(({ label, value }) => (
          <div key={label} className="flex items-center justify-between gap-4 py-3.5 text-sm">
            <dt className="text-[#64748B]">{label}</dt>
            <dd className="font-semibold tabular-nums text-[#142D4E]">{value}</dd>
          </div>
        ))}
      </dl>
    </SidePanel>
  );
}

export default AttendancePanel;
