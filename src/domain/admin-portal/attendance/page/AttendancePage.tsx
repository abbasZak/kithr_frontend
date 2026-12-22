import { useState, useEffect } from 'react';
import { CalendarDays } from 'lucide-react';

import AttendanceStats, { type AttendanceStatsData } from '../components/AttendanceStats';
import { AttendanceFilters } from '../components/AttendanceFilters';
import AttendanceTable from '../components/AttendanceTable';
import { getDashboardStats } from '../services/AttendanceService.ts';
import type { DashboardStatResponse } from '../types/AttendanceType.ts';

function mapDashboardStatsToAttendance(
  data: DashboardStatResponse
): AttendanceStatsData {
  const total = data.total_employees;
  const attendanceRate =
    total > 0 ? (data.present_today / total) * 100 : undefined;
  const absentRate =
    total > 0 ? (data.total_absent_today / total) * 100 : undefined;

  return {
    total_employees: data.total_employees,
    present_today: data.present_today,
    absent_today: data.total_absent_today,
    late_arrivals: 0, // Update if your API adds a late-arrivals field
    attendance_rate: attendanceRate,
    absent_rate: absentRate,
  };
}

function AttendancePage() {
  const [stats, setStats] = useState<AttendanceStatsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const loadStats = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const data = await getDashboardStats();
        if (active) {
          setStats(mapDashboardStatsToAttendance(data));
        }
      } catch (err) {
        console.error('Failed to load attendance stats:', err);
        if (active) {
          setError('Unable to load attendance summary.');
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };

    loadStats();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#142D4E]">
            Attendance Management
          </h1>

          <p className="mt-1 text-sm text-[#64748B]">
            Monitor and manage employee attendance records.
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm text-[#64748B]">
          <CalendarDays size={18} />
          <span>Saturday, December 12, 2026</span>
        </div>
      </div>

      {/* Error notice (non-blocking) */}
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Statistics */}
      <AttendanceStats stats={stats} isLoading={isLoading} />

      {/* Filters */}
      <AttendanceFilters />

      {/* Attendance Records */}
      <AttendanceTable />
    </div>
  );
}

export default AttendancePage;