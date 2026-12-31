import type { CSSProperties } from 'react';
import { Activity, Building2, CalendarCheck, CalendarDays, ShieldCheck, Users, type LucideIcon } from 'lucide-react';
import { useRecentActivities } from '../hooks/useRecentActivities.ts';

const MAX_ITEMS = 8;

const icons: Record<string, LucideIcon> = {
  attendance: CalendarCheck,
  leave_request: CalendarDays,
  employee: Users,
  department: Building2,
  role: ShieldCheck,
};

const formatWhen = (value: string) => {
  const date = new Date(value);
  const time = date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  if (date.toDateString() === new Date().toDateString()) return time;
  return `${date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}, ${time}`;
};

function ActivityFeed() {
  const { activities, activityError } = useRecentActivities();

  return (
    <section
      aria-labelledby="activity-title"
      className="panel p-6"
    >
      <h2 id="activity-title" className="text-lg font-semibold text-ink">Recent activity</h2>

      {activityError && <p role="alert" className="mt-4 text-sm text-red-700">{activityError}</p>}
      {!activityError && activities.length === 0 && (
        <p className="py-12 text-center text-sm text-muted">Nothing has happened yet.</p>
      )}

      <ol className="mt-5 space-y-5">
        {activities.slice(0, MAX_ITEMS).map((activity, index) => {
          const Icon = icons[activity.entity_type] ?? Activity;
          return (
            <li
              key={activity.id}
              className="animate-rise flex gap-3.5"
              style={{ '--i': index } as CSSProperties}
            >
              <Icon size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-leaf" />
              <div className="min-w-0">
                <p className="break-words text-sm font-medium text-ink">
                  {activity.description}
                </p>
                <p className="mt-0.5 text-xs text-muted">
                  {activity.user_name}, {formatWhen(activity.created_at)}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export default ActivityFeed;
