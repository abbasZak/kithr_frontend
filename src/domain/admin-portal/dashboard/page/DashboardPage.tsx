import PageHeader from '@/components/ui/PageHeader.tsx';
import useAuth from '@/hooks/useAuth.ts';
import LoadError from '../../leave/components/LoadError';
import { getToday } from '../../leave/utils/leaveCalendar.ts';
import { parseDate } from '../../leave/utils/leaveFormat.ts';
import ActivityFeed from '../components/ActivityFeed';
import TodayPanel from '../components/TodayPanel';
import TodayTimeline from '../components/TodayTimeline';
import { useDashboard } from '../hooks/useDashboard.ts';

function DashboardPage() {
  const { user } = useAuth();
  const { data, loadError, reload } = useDashboard();

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Welcome${user?.name ? `, ${user.name.trim().split(/\s+/)[0]}` : ''}`}
        description={parseDate(getToday()).toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        })}
      />

      {loadError && <LoadError message={loadError} onRetry={reload} />}

      {/* Keeps the panel's space, so the page doesn't jump when it loads */}
      {!data && !loadError && (
        <div role="status" className="h-96 animate-pulse rounded-2xl bg-mist motion-reduce:animate-none">
          <span className="sr-only">Loading today’s numbers...</span>
        </div>
      )}

      {data && <TodayPanel stats={data.stats} records={data.records} />}

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,3fr)]">
        {data && <TodayTimeline records={data.records} />}
        <ActivityFeed />
      </div>
    </div>
  );
}

export default DashboardPage;
