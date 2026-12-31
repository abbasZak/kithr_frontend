import { DAY_END, DAY_START, useWorkday } from '../hooks/useWorkday';

const WORK_START = 9 * 60;

/* Made-up people. Times are minutes after midnight. */
const PEOPLE: { name: string; team: string; in?: number; out?: number }[] = [
  { name: 'Grace Bello', team: 'Operations', in: 7 * 60 + 48, out: 16 * 60 + 5 },
  { name: 'Amina Yusuf', team: 'Finance', in: 8 * 60 + 12, out: 17 * 60 },
  { name: 'Daniel Okoro', team: 'Engineering', in: 8 * 60 + 41, out: 17 * 60 + 35 },
  { name: 'Musa Ibrahim', team: 'Sales', in: 9 * 60 + 38, out: 17 * 60 + 50 },
  { name: 'Tolu Adeyemi', team: 'Design' },
];

const HOURS = [7, 9, 11, 13, 15, 17];

const toPercent = (minutes: number) => ((minutes - DAY_START) / (DAY_END - DAY_START)) * 100;

const formatClock = (minutes: number) => {
  const hour = Math.floor(minutes / 60);
  return `${hour % 12 || 12}:${String(minutes % 60).padStart(2, '0')} ${hour < 12 ? 'AM' : 'PM'}`;
};

const getStatus = (person: (typeof PEOPLE)[number], time: number) => {
  if (person.in === undefined) return { label: 'On leave', color: 'text-sky-300' };
  if (time < person.in) {
    return time > WORK_START
      ? { label: 'Late', color: 'text-amber-300' }
      : { label: 'Not in yet', color: 'text-slate-400' };
  }
  if (person.out !== undefined && time >= person.out) {
    return { label: `Left ${formatClock(person.out)}`, color: 'text-slate-300' };
  }
  return { label: `In ${formatClock(person.in)}`, color: 'text-mint' };
};

/* A sample team's day. It plays once, then visitors can drag the time themselves. */
const WorkdayScene = () => {
  const { time, changeTime } = useWorkday();
  const inNow = PEOPLE.filter(
    (person) => person.in !== undefined && time >= person.in && time < (person.out ?? DAY_END)
  ).length;

  return (
    <figure>
      <div className="rounded-3xl border border-white/10 bg-ink-soft p-5 sm:p-8">
        <div className="flex items-end justify-between gap-4">
          <p className="whitespace-nowrap font-display text-4xl font-semibold tracking-tight sm:text-6xl">
            {formatClock(time)}
          </p>
          <p className="text-right text-sm text-slate-300 sm:text-base">
            <span className="font-display text-2xl font-semibold text-mint sm:text-4xl">
              {inNow}
            </span>{' '}
            of {PEOPLE.length} in now
          </p>
        </div>

        <ul className="mt-7 space-y-5 sm:mt-9 sm:space-y-0">
          {PEOPLE.map((person) => {
            const status = getStatus(person, time);
            const lateUntil =
              person.in !== undefined && person.in > WORK_START ? Math.min(time, person.in) : 0;
            const workedUntil = Math.min(time, person.out ?? DAY_END);

            return (
              <li
                key={person.name}
                className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 sm:grid-cols-[150px_minmax(0,1fr)_120px] sm:border-t sm:border-white/[0.07] sm:py-3.5"
              >
                <div>
                  <p className="text-sm font-semibold">{person.name}</p>
                  <p className="text-xs text-slate-400">{person.team}</p>
                </div>
                <p
                  className={`text-right text-sm font-semibold tabular-nums sm:order-last ${status.color}`}
                >
                  {status.label}
                </p>
                <div
                  aria-hidden="true"
                  className="relative col-span-2 h-3 overflow-hidden rounded-full bg-white/[0.06] sm:col-span-1"
                >
                  {person.in === undefined && (
                    <div
                      className="absolute inset-0 opacity-40"
                      style={{
                        backgroundImage:
                          'repeating-linear-gradient(135deg, #7DD3FC 0 3px, transparent 3px 9px)',
                      }}
                    />
                  )}
                  {lateUntil > WORK_START && (
                    <div
                      className="absolute inset-y-0 bg-amber-300/70"
                      style={{
                        left: `${toPercent(WORK_START)}%`,
                        width: `${toPercent(lateUntil) - toPercent(WORK_START)}%`,
                      }}
                    />
                  )}
                  {person.in !== undefined && time > person.in && (
                    <div
                      className="absolute inset-y-0 rounded-full bg-mint"
                      style={{
                        left: `${toPercent(person.in)}%`,
                        width: `${toPercent(workedUntil) - toPercent(person.in)}%`,
                      }}
                    />
                  )}
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-6 grid gap-x-6 sm:grid-cols-[150px_minmax(0,1fr)_120px]">
          <label htmlFor="workday-time" className="text-sm font-semibold text-slate-300">
            Drag to change the time
          </label>
          <div>
            <input
              id="workday-time"
              type="range"
              min={DAY_START}
              max={DAY_END}
              step={5}
              value={time}
              aria-valuetext={formatClock(time)}
              onChange={(event) => changeTime(Number(event.target.value))}
              className="block h-6 w-full cursor-pointer accent-mint"
            />
            <div aria-hidden="true" className="relative mt-1 h-4 text-xs tabular-nums text-slate-400">
              {HOURS.map((hour) => (
                <span
                  key={hour}
                  className="absolute -translate-x-1/2 first:translate-x-0"
                  style={{ left: `${toPercent(hour * 60)}%` }}
                >
                  {hour}:00
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-sm text-slate-400">Sample team and times.</figcaption>
    </figure>
  );
};

export default WorkdayScene;
