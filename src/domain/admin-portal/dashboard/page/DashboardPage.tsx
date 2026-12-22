import {
  CalendarDays,
  Clock,
  UserCheck,
  UserX,
  ArrowUpRight,
} from 'lucide-react';

import { useEffect, useState } from 'react';

import StatisticsPage from '../components/StatisticsPage';
import RecentActivitiesTable from '../components/RecentActivitiesTable';
import { getDashboardStats, getRecentCheckIns } from '../service/dashboardService.ts'
import type {DashboardStatResponse, RecentAttendanceResponse} from '../types/dashboard.ts'; 

 /* KithHR tokens
  navy #1E2A3F · green #0F9D6B · green-tint #E7F6EF · navy-tint #EEF1F6
*/


const today = new Date().toLocaleDateString('en-NG', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

/* Presentation only */
const initials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

const statusStyles: Record<string, { badge: string; dot: string }> = {
  'Checked in': { badge: 'bg-[#E7F6EF] text-[#0B6B49]', dot: 'bg-[#0F9D6B]' },
  'Checked out': { badge: 'bg-[#EEF1F6] text-[#1E2A3F]', dot: 'bg-[#1E2A3F]' },
  'Not checked in': { badge: 'bg-red-50 text-red-700', dot: 'bg-red-500' },
};

function DashboardPage() {
  const [stats, setStats] = useState<DashboardStatResponse | null>(null)
  const [isStatsLoading, setIsStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState<string | null>(null);
  const [attendanceError, setAttendanceError] = useState<string>("");
  const [attendanceData, setAttendanceData] = useState<RecentAttendanceResponse | null>(null);

  useEffect(() => {
    let isCurrent = true;

    const fetchStats = async () => {
      try {
        const statData = await getDashboardStats();
        if (isCurrent) {
          setStats(statData);
        }
      } catch (error) {
        console.error('Unable to load dashboard statistics', error);
        if (isCurrent) {
          setStatsError('Unable to load dashboard statistics.');
        }
      } finally {
        if (isCurrent) {
          setIsStatsLoading(false);
        }
      }
    };

    void fetchStats();

    return () => {
      isCurrent = false;
    };
  }, []);

  useEffect(() => {
    let isCurrent = true;
    async function getTodaysAttendance() {
      
      try {
        const attendanceData = await getRecentCheckIns();
        if (isCurrent) {
          setAttendanceData(attendanceData);
        }
        
      } catch (err) {
        console.error('Error getting attendance data');
        setAttendanceError("Unable to load todays attendance.");
      }
    }

    void getTodaysAttendance();

    return () => {
      isCurrent = false;
    }
  }, [])

  return (
    <div className="space-y-10">

      {/* Welcome Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

        <div>
          <h1 className="text-[1.7rem] font-extrabold leading-tight tracking-tight text-[#1E2A3F]">
            Dashboard
          </h1>

          <p className="mt-1.5 text-sm text-slate-500">
            Welcome back, Admin! Here's what's happening in your organization.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-[#1E2A3F] sm:self-auto">
          <CalendarDays size={16} className="text-[#0F9D6B]" />
          {today}
        </div>

      </div>

      {/* Statistics Cards */}
      <section>
        <div className="mb-4">
          <h2 className="text-base font-bold text-[#1E2A3F]">
            Organization overview
          </h2>

          <p className="mt-0.5 text-sm text-slate-500">
            A quick overview of your workforce
          </p>
        </div>

        <StatisticsPage
          stats={stats}
          isLoading={isStatsLoading}
          error={statsError}
        />
      </section>

      {/* Attendance Overview */}
      <section>
        <div className="mb-4">
          <h2 className="text-base font-bold text-[#1E2A3F]">
            Today's attendance
          </h2>

          <p className="mt-0.5 text-sm text-slate-500">
            Employee attendance summary for today
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">

          {/* Attendance Progress */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-1">

            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-600">
                Attendance rate
              </h3>

              <span className="flex items-center gap-1 rounded-full bg-[#E7F6EF] px-2.5 py-1 text-xs font-semibold text-[#0B6B49]">
                <ArrowUpRight size={13} />
                Good
              </span>
            </div>

            <p className="mt-5 text-5xl font-extrabold tracking-tight text-[#1E2A3F]">
              87.1%
            </p>

            <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-[#EEF1F6]">
              <div className="h-full w-[87.1%] rounded-full bg-[#0F9D6B]" />
            </div>

            <div className="mt-3 flex justify-between text-xs">
              <span className="text-slate-500">
                216 Present
              </span>

              <span className="font-semibold text-[#1E2A3F]">
                248 Employees
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">

              <div className="rounded-xl bg-[#E7F6EF] p-4">
                <UserCheck size={18} className="text-[#0F9D6B]" />
                <p className="mt-3 text-xl font-bold text-[#1E2A3F]">
                  216
                </p>
                <p className="text-xs text-slate-500">
                  Present
                </p>
              </div>

              <div className="rounded-xl bg-red-50 p-4">
                <UserX size={18} className="text-red-600" />
                <p className="mt-3 text-xl font-bold text-[#1E2A3F]">
                  32
                </p>
                <p className="text-xs text-slate-500">
                  Absent
                </p>
              </div>

            </div>
          </div>

          {/* Attendance Table */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white lg:col-span-2">

            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h3 className="text-base font-bold text-[#1E2A3F]">
                  Attendance records
                </h3>

                <p className="mt-0.5 text-sm text-slate-500">
                  Today's employee check-ins
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF1F6]">
                <Clock size={18} className="text-[#1E2A3F]" />
              </div>
            </div>

            {attendanceError && (
              <p role="alert" className="px-6 py-3 text-sm text-red-600">
                {attendanceError}
              </p>
            )}

            <div className="overflow-x-auto">
              <table className="w-full text-left">

                <thead className="bg-[#F7F8FB]">
                  <tr>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500">
                      Employee
                    </th>

                    <th className="px-6 py-3 text-xs font-semibold text-slate-500">
                      Check-in
                    </th>

                    <th className="px-6 py-3 text-xs font-semibold text-slate-500">
                      Check-out
                    </th>

                    <th className="px-6 py-3 text-xs font-semibold text-slate-500">
                      Status
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {attendanceData?.attendance.map((record) => {

                    const style =
                      statusStyles[record.attendance_status] ??
                      statusStyles['Not checked in'];

                    return (
                      <tr
                        key={record.employee_id}
                        className="transition-colors hover:bg-[#F7F8FB]"
                      >

                        <td className="px-6 py-3.5">
                          <div className="flex items-center gap-3">
                            <span
                              aria-hidden="true"
                              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1E2A3F] text-xs font-bold text-white"
                            >
                              {initials(record.name)}
                            </span>
                            <div>
                              <p className="text-sm font-semibold text-[#1E2A3F]">
                                {record.name}
                              </p>

                              <p className="text-xs text-slate-400">
                                {record.email}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="whitespace-nowrap px-6 py-3.5 text-sm tabular-nums text-slate-600">
                          {record.check_in}
                        </td>

                        <td className="whitespace-nowrap px-6 py-3.5 text-sm tabular-nums text-slate-600">
                          {record.check_out}
                        </td>

                        <td className="whitespace-nowrap px-6 py-3.5">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${style.badge}`}
                          >
                            <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                            {record.attendance_status}
                          </span>
                        </td>

                      </tr>
                    );
                  })}
                </tbody>

              </table>
            </div>

            <div className="border-t border-slate-100 px-6 py-3">
              <p className="text-xs text-slate-400">
                Showing {attendanceData?.attendance.length ?? 0} attendance records
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Recent Activities */}
      <section>
        <RecentActivitiesTable />
      </section>

    </div>
  );
}

export default DashboardPage;