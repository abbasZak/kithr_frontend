import type { Attendance } from '../types/AttendanceType.ts';
import {
  getArrival,
  getEndMinutes,
  toMinutes,
  toPercent,
  WORK_START,
  type DayRange,
} from '../utils/attendanceDay.ts';

interface WorkdayBarProps {
  record: Attendance;
  range: DayRange;
  isToday: boolean;
  /* For use on a dark background */
  dark?: boolean;
}

const latePattern = {
  backgroundImage: 'repeating-linear-gradient(135deg, #FBBF24 0 3px, #FEF3C7 3px 7px)',
};

/* Time in the office, with the wait before a late arrival striped.
   The same times are written next to it, so screen readers can skip the bar. */
function WorkdayBar({ record, range, isToday, dark = false }: WorkdayBarProps) {
  const checkIn = record.check_in ? toMinutes(record.check_in) : null;
  const end = getEndMinutes(record, isToday);
  const place = (from: number, to: number) => ({
    left: `${toPercent(from, range)}%`,
    width: `${Math.max(0, toPercent(to, range) - toPercent(from, range))}%`,
  });

  return (
    <div aria-hidden="true" className="relative h-7">
      <div className={`absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full ${
          dark ? 'bg-white/10' : 'bg-mist'
        }`} />

      {checkIn !== null && getArrival(record) === 'late' && (
        <div
          className="absolute top-1/2 h-1.5 -translate-y-1/2"
          style={{ ...place(WORK_START, checkIn), ...latePattern }}
        />
      )}

      {checkIn !== null && end !== null && (
        <div
          className={`animate-grow absolute top-1/2 h-3.5 min-w-1.5 -translate-y-1/2 ${
            record.check_out ? 'rounded' : 'rounded-l'
          } ${dark || !record.check_out ? 'bg-mint' : 'bg-leaf'}`}
          style={place(checkIn, end)}
        />
      )}

      {/* Never checked out: only the arrival is known */}
      {checkIn !== null && end === null && (
        <div
          className="absolute top-1/2 h-3.5 w-1.5 -translate-y-1/2 rounded bg-leaf"
          style={{ left: `${toPercent(checkIn, range)}%` }}
        />
      )}

      <div
        className={`absolute inset-y-0 w-px ${dark ? 'bg-white/50' : 'bg-ink/40'}`}
        style={{ left: `${toPercent(WORK_START, range)}%` }}
      />
    </div>
  );
}

export default WorkdayBar;
