import { useEffect, useState } from 'react';
import { getDashboardStats, getRecentCheckIns } from '../service/dashboardService.ts';
import type { DashboardStatResponse, RecentAttendanceResponse } from '../types/dashboard.ts';

export function useDashboard() {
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

  return {
    stats,
    isStatsLoading,
    statsError,
    attendanceData,
    attendanceError,
  };
}
