import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import useAuth from '@/hooks/useAuth.ts';
import LeaveStatusBadge from '../../../admin-portal/leave/components/LeaveStatusBadge';
import LoadError from '../../../admin-portal/leave/components/LoadError';
import { getToday, overlaps } from '../../../admin-portal/leave/utils/leaveCalendar';
import {
  formatDateRange,
  formatDays,
  parseDate,
} from '../../../admin-portal/leave/utils/leaveFormat';
import MonthSummary from '../../attendance/components/MonthSummary';
import TodayCard from '../../attendance/components/TodayCard';
import { useMyAttendance } from '../../attendance/hooks/useMyAttendance';
import LeaveBalances from '../../leave/components/LeaveBalances';
import { useMyLeaveBalances, useMyLeaveRequests } from '../../leave/hooks/useMyLeave';

interface CardProps {
  title: string;
  /* Cards appear one after another */
  order: number;
  link: { to: string; label: string };
  source: { data: unknown; loadError: string; reload: () => void };
  children: ReactNode;
}

function Card({ title, order, link, source, children }: CardProps) {
  return (
    <section
      className="animate-rise rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6"
      style={{ '--i': order } as CSSProperties}
    >
      <div className="mb-5 flex items-baseline justify-between gap-4">
        <h2 className="text-lg font-bold text-[#142D4E]">{title}</h2>
        <Link
          to={link.to}
          className="whitespace-nowrap text-sm font-semibold text-[#0B7A53] hover:underline"
        >
          {link.label}
        </Link>
      </div>
      {source.loadError && <LoadError message={source.loadError} onRetry={source.reload} />}
      {!source.data && !source.loadError && (
        <p className="text-sm text-[#64748B]" role="status">Loading...</p>
      )}
      {children}
    </section>
  );
}

function EmployeeDashboardPage() {
  const { user } = useAuth();
  const today = getToday();
  const attendance = useMyAttendance(today.slice(0, 7));
  const balances = useMyLeaveBalances(today.slice(0, 4));
  const requests = useMyLeaveRequests();

  const leaveToday = requests.data?.find(
    (request) => request.status === 'approved' && overlaps(request, today, today)
  );
  const upcoming = requests.data
    ?.filter(
      (request) =>
        request.end_date >= today && (request.status === 'pending' || request.status === 'approved')
    )
    .sort((a, b) => a.start_date.localeCompare(b.start_date))
    .slice(0, 4);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#142D4E]">
          Welcome{user?.name ? `, ${user.name.trim().split(/\s+/)[0]}` : ''}
        </h1>
        <p className="mt-1 text-sm text-[#64748B]">
          {parseDate(today).toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'long',
            day: 'numeric',
            year: 'numeric',
          })}
        </p>
      </div>

      {attendance.data && (
        <TodayCard
          record={attendance.data.find((record) => record.date === today)}
          leaveName={leaveToday?.leave_type_name}
          onChanged={attendance.reload}
        />
      )}

      <Card
        title="This month"
        order={1}
        link={{ to: '/employee/attendance', label: 'View attendance' }}
        source={attendance}
      >
        {attendance.data && <MonthSummary records={attendance.data} today={today} />}
      </Card>

      <div className="grid items-start gap-6 lg:grid-cols-2">
        <Card
          title={`Leave balance ${today.slice(0, 4)}`}
          order={2}
          link={{ to: '/employee/leave', label: 'Request leave' }}
          source={balances}
        >
          {balances.data && <LeaveBalances balances={balances.data} />}
        </Card>

        <Card
          title="Upcoming leave"
          order={3}
          link={{ to: '/employee/leave', label: 'View all' }}
          source={requests}
        >
          {upcoming?.length === 0 && (
            <p className="text-sm text-[#64748B]">You have no leave coming up.</p>
          )}
          {upcoming && upcoming.length > 0 && (
            <ul className="divide-y divide-[#EEF2F6]">
              {upcoming.map((request) => (
                <li
                  key={request.id}
                  className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#142D4E]">
                      {formatDateRange(request.start_date, request.end_date)}
                    </p>
                    <p className="mt-0.5 text-xs text-[#64748B]">
                      {request.leave_type_name}, {formatDays(request.total_days)}
                    </p>
                  </div>
                  <LeaveStatusBadge status={request.status} />
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}

export default EmployeeDashboardPage;
