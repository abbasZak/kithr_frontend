import type { ArrivalFilter } from '../hooks/useAttendance.ts';
import type { Arrival } from '../types/AttendanceType.ts';
import { arrivalLabels } from '../utils/attendanceDay.ts';

interface AttendanceSummaryProps {
  counts: Record<ArrivalFilter, number>;
  isToday: boolean;
}

const segments: { arrival: Arrival; color: string }[] = [
  { arrival: 'on-time', color: 'bg-[#0B7A53]' },
  { arrival: 'late', color: 'bg-amber-400' },
  { arrival: 'absent', color: 'bg-[#CBD5E1]' },
];

/* The whole team as one bar, split by how they arrived. */
function AttendanceSummary({ counts, isToday }: AttendanceSummaryProps) {
  const cameIn = counts['on-time'] + counts.late;

  return (
    <section
      aria-labelledby="attendance-summary-title"
      className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6"
    >
      <h2 id="attendance-summary-title" className="text-lg font-bold text-[#142D4E]">
        <span className="mr-2 text-4xl tabular-nums">{cameIn}</span>
        of {counts.all} {counts.all === 1 ? 'employee' : 'employees'}{' '}
        {isToday ? 'checked in today' : 'checked in'}
      </h2>

      <div aria-hidden="true" className="mt-5 flex h-4 gap-1">
        {segments.map(
          ({ arrival, color }) =>
            counts[arrival] > 0 && (
              <div
                key={arrival}
                className={`min-w-2 rounded ${color}`}
                style={{ flexGrow: counts[arrival], flexBasis: 0 }}
              />
            )
        )}
      </div>

      <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
        {segments.map(({ arrival, color }) => (
          <div key={arrival} className="flex items-center gap-2 text-sm">
            <span aria-hidden="true" className={`h-3 w-3 rounded-sm ${color}`} />
            <dt className="text-[#475569]">{arrivalLabels[arrival]}</dt>
            <dd className="font-bold tabular-nums text-[#142D4E]">{counts[arrival]}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default AttendanceSummary;
