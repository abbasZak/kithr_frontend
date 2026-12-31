import { Link } from 'react-router-dom';
import { canOpenPage } from '@/config/access.ts';
import useAuth from '@/hooks/useAuth.ts';
import ArrivalBadge from '../../attendance/components/ArrivalBadge';
import WorkdayBar from '../../attendance/components/WorkdayBar';
import type { Attendance } from '../../attendance/types/AttendanceType.ts';
import { getArrival, getDayRange } from '../../attendance/utils/attendanceDay.ts';
import { formatHour, formatTime } from '../../attendance/utils/attendanceFormat.ts';

const MAX_ROWS = 8;

/* Everyone who checked in, latest first. */
function TodayTimeline({ records }: { records: Attendance[] }) {
  const { user } = useAuth();
  const arrived = records
    .filter((record) => record.check_in)
    .sort((a, b) => (b.check_in ?? '').localeCompare(a.check_in ?? ''));
  const range = getDayRange(arrived, true);

  return (
    <section
      aria-labelledby="timeline-title"
      className="panel p-6"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="timeline-title" className="text-lg font-semibold text-ink">Latest arrivals</h2>
        {canOpenPage(user, '/admin/attendance') && (
          <Link
            to="/admin/attendance"
            className="whitespace-nowrap text-sm font-semibold text-leaf hover:underline"
          >
            View attendance
          </Link>
        )}
      </div>

      {arrived.length === 0 ? (
        <p className="py-12 text-center text-sm text-muted">Nobody has checked in yet today.</p>
      ) : (
        <>
          <ul className="mt-4 divide-y divide-line">
            {arrived.slice(0, MAX_ROWS).map((record) => (
              <li
                key={record.employee_id}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 gap-y-1 py-3 sm:grid-cols-[150px_minmax(0,1fr)_auto]"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-ink">
                    {record.employee_name}
                  </p>
                  <p className="text-xs tabular-nums text-muted">
                    {formatTime(record.check_in)}
                    {record.check_out && ` to ${formatTime(record.check_out)}`}
                  </p>
                </div>
                <div className="sm:order-last">
                  <ArrivalBadge arrival={getArrival(record)} />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <WorkdayBar record={record} range={range} isToday />
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted">
            Bars run from {formatHour(range.start)} to {formatHour(range.end)}. The line marks 09:00.
          </p>
        </>
      )}
    </section>
  );
}

export default TodayTimeline;
