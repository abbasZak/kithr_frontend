import WorkdayBar from '../../../admin-portal/attendance/components/WorkdayBar';
import {
  getArrival,
  getDayRange,
  getMinutesLate,
  getWorkedMinutes,
} from '../../../admin-portal/attendance/utils/attendanceDay';
import {
  formatDuration,
  formatHour,
  formatTime,
} from '../../../admin-portal/attendance/utils/attendanceFormat';
import ConfirmButton from '../../shared/components/ConfirmButton';
import { useCheckInOut } from '../hooks/useCheckInOut';
import type { MyAttendance } from '../types/attendance';

interface TodayCardProps {
  record: MyAttendance | undefined;
  /* Set when the employee has approved leave today */
  leaveName?: string;
  onChanged: () => void;
}

const buttonClass =
  'whitespace-nowrap rounded-xl bg-mint px-7 py-3.5 text-base font-bold text-ink transition ' +
  'hover:bg-[#5BE3B4] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 ' +
  'focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-50';

const getTitle = (record: MyAttendance | undefined, leaveName?: string) => {
  if (record?.check_out) return 'You are done for today';
  if (record) return 'You are checked in';
  return leaveName ? 'You are on leave today' : 'You have not checked in yet';
};

const getDetail = (record: MyAttendance | undefined, leaveName?: string) => {
  if (!record) return leaveName ?? 'Work starts at 9:00 AM.';

  const arrived =
    getArrival(record) === 'late'
      ? `${formatDuration(Math.max(1, getMinutesLate(record)))} late`
      : 'on time';
  const left = record.check_out ? `, out at ${formatTime(record.check_out)}` : '';
  return `In at ${formatTime(record.check_in)}, ${arrived}${left}.`;
};

function TodayCard({ record, leaveName, onChanged }: TodayCardProps) {
  const { now, isBusy, handleCheckIn, handleCheckOut } = useCheckInOut(onChanged);
  const worked = record ? getWorkedMinutes(record, true) : null;
  const range = getDayRange(record ? [record] : [], true);

  return (
    <section
      aria-labelledby="today-title"
      className="rounded-2xl bg-ink p-6 text-white sm:p-8"
    >
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-5xl font-semibold tracking-tight sm:text-6xl">
            {now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
          </p>
          <h2 id="today-title" className="mt-5 text-xl font-semibold">
            {getTitle(record, leaveName)}
          </h2>
          <p className="mt-1 text-sm text-slate-300">{getDetail(record, leaveName)}</p>
        </div>

        {!record && (
          <button type="button" disabled={isBusy} onClick={handleCheckIn} className={buttonClass}>
            {isBusy ? 'Checking in...' : 'Check in'}
          </button>
        )}
        {record && !record.check_out && (
          <ConfirmButton
            label="Check out"
            question="You can't check in again today."
            confirmLabel="Check out now"
            keepLabel="Keep working"
            isBusy={isBusy}
            dark
            className={buttonClass}
            onConfirm={handleCheckOut}
          />
        )}
      </div>

      {record && worked !== null && (
        <div className="mt-8">
          <p className="text-sm text-slate-300">
            <span className="mr-2 text-3xl font-bold tabular-nums text-white">
              {formatDuration(worked)}
            </span>
            {record.check_out ? 'worked' : 'so far'}
          </p>
          <div className="mt-3">
            <WorkdayBar record={record} range={range} isToday dark />
            <div className="mt-1 flex justify-between text-xs tabular-nums text-slate-400">
              <span>{formatHour(range.start)}</span>
              <span>{formatHour(range.end)}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default TodayCard;
