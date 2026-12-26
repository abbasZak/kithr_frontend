import type { ComponentType } from 'react';
import {
  Users,
  UserCheck,
  UserX,
  Clock,
} from 'lucide-react';

export interface AttendanceStatsData {
  total_employees: number;
  present_today: number;
  absent_today: number;
  late_arrivals: number;
  attendance_rate?: number;
  absent_rate?: number;
}

interface AttendanceStatsProps {
  stats?: AttendanceStatsData | null;
  isLoading?: boolean;
}

interface AttendanceStatCardProps {
  title: string;
  value: number | string;
  description: string;
  icon: ComponentType<{ size?: number; className?: string }>;
  color: string;
}

function AttendanceStatCard({
  title,
  value,
  description,
  icon: Icon,
  color,
}: AttendanceStatCardProps) {
  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-[#64748B]">{title}</p>

          <h2 className="mt-2 text-2xl font-bold tabular-nums text-[#142D4E]">
            {value}
          </h2>
        </div>

        <div className={`rounded-lg p-3 ${color}`}>
          <Icon size={22} />
        </div>
      </div>

      <p className="mt-4 text-xs text-[#64748B]">{description}</p>
    </div>
  );
}

function AttendanceStats({ stats, isLoading = false }: AttendanceStatsProps) {
  const formatCount = (val?: number) => {
    if (isLoading || val === undefined) return '—';
    return val;
  };

  const attendanceDescription =
    stats?.attendance_rate !== undefined
      ? `${stats.attendance_rate.toFixed(1)}% attendance rate`
      : 'Attendance rate unavailable';

  const absentDescription =
    stats?.absent_rate !== undefined
      ? `${stats.absent_rate.toFixed(1)}% of employees`
      : 'Absence rate unavailable';

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      <AttendanceStatCard
        title="Total Employees"
        value={formatCount(stats?.total_employees)}
        description="Registered employees"
        icon={Users}
        color="bg-blue-50 text-blue-600"
      />

      <AttendanceStatCard
        title="Present Today"
        value={formatCount(stats?.present_today)}
        description={attendanceDescription}
        icon={UserCheck}
        color="bg-emerald-50 text-emerald-600"
      />

      <AttendanceStatCard
        title="Absent Today"
        value={formatCount(stats?.absent_today)}
        description={absentDescription}
        icon={UserX}
        color="bg-red-50 text-red-600"
      />

      <AttendanceStatCard
        title="Late Arrivals"
        value={formatCount(stats?.late_arrivals)}
        description="Arrived after 9:00 AM"
        icon={Clock}
        color="bg-amber-50 text-amber-600"
      />
    </div>
  );
}

export default AttendanceStats;