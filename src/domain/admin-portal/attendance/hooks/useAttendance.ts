import { useState, useEffect, useMemo } from 'react';
import type { AttendanceStatsData } from '../components/AttendanceStats';
import { getDashboardStats, getAttendanceData } from '../services/AttendanceService.ts';
import type { DashboardStatResponse, Attendance } from '../types/AttendanceType.ts';
import { exportAttendance } from '../utils/attendanceFormat.ts';

const getLocalDate = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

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

export function useAttendance() {
  const [stats, setStats] = useState<AttendanceStatsData | null>(null);
  const [isStatsLoading, setIsStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState<string | null>(null);
  const [attendanceData, setAttendanceData] = useState<Attendance[] | null>(null);
  const [attendanceError, setAttendanceError] = useState('');
  const [isAttendanceLoading, setIsAttendanceLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [date, setDate] = useState(getLocalDate);
  const [status, setStatus] = useState('all');
  const [selectedRecord, setSelectedRecord] = useState<Attendance | null>(null);

  useEffect(() => {
    let active = true;

    const loadStats = async () => {
      setIsStatsLoading(true);
      setStatsError(null);

      try {
        const data = await getDashboardStats();
        if (active) {
          setStats(mapDashboardStatsToAttendance(data));
        }
      } catch (err) {
        console.error('Failed to load attendance stats:', err);
        if (active) {
          setStatsError('Unable to load attendance summary.');
        }
      } finally {
        if (active) {
          setIsStatsLoading(false);
        }
      }
    };

    loadStats();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;

    const loadAttendance = async () => {
      setIsAttendanceLoading(true);
      setAttendanceData(null);
      setAttendanceError('');

      try {
        const response = await getAttendanceData(date);
        if (active) {
          setAttendanceData(response.attendance);
        }
      } catch (err) {
        console.error('Failed to load attendance records:', err);
        if (active) {
          setAttendanceError('Unable to load attendance records.');
        }
      } finally {
        if (active) {
          setIsAttendanceLoading(false);
        }
      }
    };

    loadAttendance();

    return () => {
      active = false;
    };
  }, [date]);

  const filteredAttendance = useMemo(() => {
    if (!attendanceData) return null;

    const normalizedSearch = search.trim().toLocaleLowerCase();
    return attendanceData.filter((record) => {
      const matchesSearch =
        !normalizedSearch ||
        record.employee_name.toLocaleLowerCase().includes(normalizedSearch) ||
        (record.department_name ?? '').toLocaleLowerCase().includes(normalizedSearch);
      const matchesStatus = status === 'all' || record.status === status;
      return matchesSearch && matchesStatus;
    });
  }, [attendanceData, search, status]);

  const selectedDate = new Date(`${date}T00:00:00`);
  const maxDate = getLocalDate();
  const isFiltering = Boolean(search.trim()) || status !== 'all';

  const handleExport = () => {
    if (filteredAttendance?.length) {
      exportAttendance(filteredAttendance, date);
    }
  };

  return {
    stats,
    isStatsLoading,
    statsError,
    attendanceError,
    isAttendanceLoading,
    filteredAttendance,
    isFiltering,
    search,
    setSearch,
    date,
    setDate,
    selectedDate,
    maxDate,
    status,
    setStatus,
    selectedRecord,
    setSelectedRecord,
    handleExport,
  };
}
