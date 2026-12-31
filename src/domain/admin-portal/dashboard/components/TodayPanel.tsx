import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { useCountUp } from '@/hooks/useCountUp.ts';
import type { Arrival, Attendance } from '../../attendance/types/AttendanceType.ts';
import { arrivalLabels, getArrival } from '../../attendance/utils/attendanceDay.ts';
import type { DashboardStatResponse } from '../types/dashboard.ts';

const groups: { arrival: Arrival; color: string }[] = [
  { arrival: 'on-time', color: 'bg-mint' },
  { arrival: 'late', color: 'bg-amber-300' },
  { arrival: 'absent', color: 'bg-white/15' },
];

/* More squares than this are too small to tell apart, so a bar is shown instead */
const MAX_SQUARES = 150;

function Figure({ label, value }: { label: string; value: number }) {
  const shown = useCountUp(value);
  return (
    <div className="flex flex-col-reverse justify-end">
      <dt className="mt-1 text-sm text-emerald-100">{label}</dt>
      <dd className="font-display text-3xl font-semibold">{shown}</dd>
    </div>
  );
}

interface TodayPanelProps {
  stats: DashboardStatResponse;
  records: Attendance[];
}

/* The whole team today, one square per person. */
function TodayPanel({ stats, records }: TodayPanelProps) {
  const present = useCountUp(stats.present_today);
  const byArrival = groups.map((group) => ({
    ...group,
    people: records.filter((record) => getArrival(record) === group.arrival),
  }));
  const squares = byArrival.flatMap(({ color, arrival, people }) =>
    people.map((person) => ({
      id: person.employee_id,
      color,
      title: `${person.employee_name}: ${arrivalLabels[arrival]}`,
    }))
  );

  return (
    <section aria-labelledby="today-title" className="rounded-2xl bg-pine p-6 text-white sm:p-9">
      <h2 id="today-title" className="text-base font-semibold text-emerald-100">In today</h2>

      <div className="mt-3 grid gap-8 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-end lg:gap-16">
        <p className="whitespace-nowrap">
          <span className="font-display text-7xl font-semibold leading-none sm:text-8xl">
            {present}
          </span>
          <span className="ml-3 text-xl text-emerald-100">of {stats.total_employees}</span>
        </p>

        <div>
          {records.length === 0 && (
            <p className="text-emerald-100">
              No employees yet.{' '}
              <Link to="/admin/employees" className="font-semibold text-mint hover:underline">
                Add your first one
              </Link>
            </p>
          )}
          {records.length > MAX_SQUARES ? (
            <div aria-hidden="true" className="animate-grow flex h-6 gap-1">
              {byArrival.map(
                ({ arrival, color, people }) =>
                  people.length > 0 && (
                    <div
                      key={arrival}
                      className={`min-w-2 rounded ${color}`}
                      style={{ flexGrow: people.length, flexBasis: 0 }}
                    />
                  )
              )}
            </div>
          ) : (
            <div aria-hidden="true" className="flex flex-wrap gap-2">
              {squares.map(({ id, color, title }, index) => (
                <span
                  key={id}
                  title={title}
                  className={`animate-pop h-7 w-7 rounded-lg ${color}`}
                  style={{ '--i': index } as CSSProperties}
                />
              ))}
            </div>
          )}

          {records.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-emerald-100">
              {byArrival.map(({ arrival, color, people }) => (
                <li key={arrival} className="flex items-center gap-2">
                  <span aria-hidden="true" className={`h-3 w-3 rounded ${color}`} />
                  {arrivalLabels[arrival]}
                  <strong className="tabular-nums text-white">{people.length}</strong>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <dl className="mt-9 grid grid-cols-2 gap-6 border-t border-white/10 pt-7 sm:grid-cols-4">
        <Figure label="Still working" value={stats.total_checkIns - stats.total_checkOut} />
        <Figure label="Checked out" value={stats.total_checkOut} />
        <Figure label="Employees" value={stats.total_employees} />
        <Figure label="Departments" value={stats.total_departments} />
      </dl>
    </section>
  );
}

export default TodayPanel;
