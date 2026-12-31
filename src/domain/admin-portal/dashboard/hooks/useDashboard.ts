import { useEffect, useState } from 'react';
import { getAttendanceData } from '../../attendance/services/AttendanceService.ts';
import type { Attendance } from '../../attendance/types/AttendanceType.ts';
import { getToday } from '../../leave/utils/leaveCalendar.ts';
import { getDashboardStats } from '../service/dashboardService.ts';
import type { DashboardStatResponse } from '../types/dashboard.ts';

interface DashboardData {
  stats: DashboardStatResponse;
  records: Attendance[];
}

export function useDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loadError, setLoadError] = useState('');
  // Changing this number triggers a reload
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    let active = true;

    Promise.all([getDashboardStats(), getAttendanceData(getToday())])
      .then(([stats, { attendance }]) => {
        if (!active) return;
        setData({ stats, records: attendance });
        setLoadError('');
      })
      .catch((error) => {
        console.error('Unable to load the dashboard', error);
        if (active) setLoadError('Unable to load today’s numbers.');
      });

    return () => {
      active = false;
    };
  }, [reloadCount]);

  return { data, loadError, reload: () => setReloadCount((count) => count + 1) };
}
