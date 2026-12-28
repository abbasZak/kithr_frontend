import type { LeaveRequest } from '../types/leave';
import { addDays, getToday, isWeekend, overlaps } from '../utils/leaveCalendar';
import { formatDateRange, parseDate } from '../utils/leaveFormat';

interface LeaveTimelineProps {
  requests: LeaveRequest[];
  onSelect: (request: LeaveRequest) => void;
}

const DAY_COUNT = 21;
const MAX_ROWS = 8;

const pendingPattern = {
  backgroundImage:
    'repeating-linear-gradient(135deg, #FDE9BF 0 6px, #FFF6E0 6px 12px)',
};

/* The next three weeks, one row per approved or pending request. */
function LeaveTimeline({ requests, onSelect }: LeaveTimelineProps) {
  const today = getToday();
  const days = Array.from({ length: DAY_COUNT }, (_, index) => addDays(today, index));
  const lastDay = days[DAY_COUNT - 1];

  const upcoming = requests
    .filter(
      (request) =>
        (request.status === 'approved' || request.status === 'pending') &&
        overlaps(request, today, lastDay)
    )
    .sort((a, b) => a.start_date.localeCompare(b.start_date));
  const rows = upcoming.slice(0, MAX_ROWS);

  const awayToday = new Set(
    upcoming
      .filter((request) => request.status === 'approved' && request.start_date <= today)
      .map((request) => request.employee_id)
  ).size;

  const columns = { gridTemplateColumns: `repeat(${DAY_COUNT}, minmax(0, 1fr))` };

  return (
    <section
      aria-labelledby="leave-timeline-title"
      className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white"
    >
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 px-5 pb-4 pt-5">
        <div>
          <h2 id="leave-timeline-title" className="text-lg font-bold text-[#142D4E]">
            {awayToday === 0
              ? 'Everyone is in today'
              : `${awayToday} ${awayToday === 1 ? 'person is' : 'people are'} away today`}
          </h2>
          <p className="mt-0.5 text-sm text-[#64748B]">
            Leave from {formatDateRange(today, lastDay)}
          </p>
        </div>

        <div className="flex gap-4 text-xs text-[#475569]">
          <span className="flex items-center gap-2">
            <span className="h-3 w-5 rounded bg-[#0B7A53]" /> Approved
          </span>
          <span className="flex items-center gap-2">
            <span className="h-3 w-5 rounded ring-1 ring-inset ring-amber-400" style={pendingPattern} />
            Awaiting decision
          </span>
        </div>
      </div>

      <div className="overflow-x-auto border-t border-[#E2E8F0]">
        <div className="min-w-[820px]">
          <div className="flex">
            <div className="w-44 shrink-0" />
            <div className="grid flex-1" style={columns}>
              {days.map((day) => (
                <div
                  key={day}
                  className={`py-2 text-center text-[11px] leading-tight ${
                    isWeekend(day) ? 'bg-[#F6F8FB] text-[#64748B]' : 'text-[#475569]'
                  }`}
                >
                  {parseDate(day).toLocaleDateString('en-US', { weekday: 'narrow' })}
                  <span
                    className={`mx-auto mt-1 flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold tabular-nums ${
                      day === today ? 'bg-[#142D4E] text-white' : ''
                    }`}
                  >
                    {parseDate(day).getDate()}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {rows.map((request) => {
            const start = Math.max(0, days.indexOf(request.start_date));
            const end = request.end_date >= lastDay ? DAY_COUNT - 1 : days.indexOf(request.end_date);
            const isPending = request.status === 'pending';

            return (
              <div key={request.id} className="flex border-t border-[#EEF2F6]">
                <p className="w-44 shrink-0 truncate px-5 py-3 text-sm font-medium text-[#142D4E]">
                  {request.employee_name}
                </p>
                <div className="grid flex-1" style={columns}>
                  {days.map((day, index) => (
                    <div
                      key={day}
                      style={{ gridColumn: index + 1, gridRow: 1 }}
                      className={isWeekend(day) ? 'bg-[#F6F8FB]' : ''}
                    />
                  ))}
                  <button
                    type="button"
                    onClick={() => onSelect(request)}
                    title={`${request.leave_type_name}, ${formatDateRange(request.start_date, request.end_date)}`}
                    aria-label={`${request.employee_name}, ${request.leave_type_name}, ${formatDateRange(request.start_date, request.end_date)}, ${isPending ? 'awaiting decision' : 'approved'}`}
                    style={{
                      gridColumn: `${start + 1} / ${end + 2}`,
                      gridRow: 1,
                      ...(isPending ? pendingPattern : {}),
                    }}
                    className={`mx-0.5 my-2 min-w-0 truncate rounded-md px-2 text-left text-xs font-semibold transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D4E] ${
                      isPending
                        ? 'text-amber-900 ring-1 ring-inset ring-amber-400'
                        : 'bg-[#0B7A53] text-white'
                    }`}
                  >
                    {request.leave_type_name}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {rows.length === 0 && (
        <p className="border-t border-[#EEF2F6] px-5 py-6 text-sm text-[#64748B]">
          No leave is booked for the next three weeks.
        </p>
      )}
      {upcoming.length > MAX_ROWS && (
        <p className="border-t border-[#EEF2F6] px-5 py-3 text-xs text-[#64748B]">
          {upcoming.length - MAX_ROWS} more in the list below
        </p>
      )}
    </section>
  );
}

export default LeaveTimeline;
