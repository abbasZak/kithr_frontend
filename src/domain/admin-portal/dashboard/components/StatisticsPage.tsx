import type { ComponentType } from 'react';
import {
  Users,
  Building2,
  UserCheck,
  UserX,
  LogIn,
  LogOut,
} from 'lucide-react';
import type { DashboardStatResponse } from '../types/dashboard.ts';


interface StatisticsPageProps {
  stats: DashboardStatResponse | null;
  isLoading: boolean;
  error: string | null;
}

/*
  Icon chips use the KithHR palette: navy for neutral counts,
  green for positive attendance, red only for absence.
*/
const NEUTRAL = { iconBg: 'bg-[#EEF1F6]', iconColor: 'text-[#1E2A3F]' };
const POSITIVE = { iconBg: 'bg-[#E7F6EF]', iconColor: 'text-[#0F9D6B]' };
const NEGATIVE = { iconBg: 'bg-red-50', iconColor: 'text-red-600' };

interface StatCardProps {
  title: string;
  value: number | string;
  description: string;
  icon: ComponentType<{ size?: number; className?: string }>;
  iconBg: string;
  iconColor: string;
}

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  iconBg,
  iconColor,
}: StatCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 transition-colors duration-200 hover:border-[#0F9D6B]/40">
      <div className="flex items-start justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>

        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconBg}`}
        >
          <Icon size={19} className={iconColor} />
        </div>
      </div>

      <h2 className="mt-4 text-4xl font-extrabold tracking-tight tabular-nums text-[#1E2A3F]">
        {value}
      </h2>

      <p className="mt-1.5 text-sm text-slate-400">{description}</p>
    </div>
  );
}

function StatisticsPage({ stats, isLoading, error }: StatisticsPageProps) {
  if (error) {
    return (
      <p className="text-sm text-red-600" role="alert">
        {error}
      </p>
    );
  }

  const formatValue = (val?: number) => {
    if (isLoading) return '—';
    return val?.toLocaleString() ?? '—';
  };

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      <StatCard
        title="Total Employees"
        value={formatValue(stats?.total_employees)}
        description="Registered employees"
        icon={Users}
        {...NEUTRAL}
      />

      <StatCard
        title="Departments"
        value={formatValue(stats?.total_departments)}
        description="Active departments"
        icon={Building2}
        {...NEUTRAL}
      />

      <StatCard
        title="Present Today"
        value={formatValue(stats?.present_today)}
        description="Employees at work"
        icon={UserCheck}
        {...POSITIVE}
      />

      <StatCard
        title="Absent Today"
        value={formatValue(stats?.total_absent_today)}
        description="Employees absent"
        icon={UserX}
        {...NEGATIVE}
      />

      <StatCard
        title="Total Check-ins"
        value={formatValue(stats?.total_checkIns)}
        description="Check-ins recorded"
        icon={LogIn}
        {...POSITIVE}
      />

      <StatCard
        title="Total Check-outs"
        value={formatValue(stats?.total_checkOut)}
        description="Check-outs recorded"
        icon={LogOut}
        {...NEUTRAL}
      />
    </div>
  );
}

export default StatisticsPage;