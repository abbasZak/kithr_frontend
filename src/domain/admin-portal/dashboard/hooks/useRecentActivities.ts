import { useEffect, useState } from 'react';
import { getRecentActivities } from '../service/dashboardService.ts';
import type { RecentActivities } from '../types/dashboard.ts';

export function useRecentActivities() {
  const [activities, setActivities] = useState<RecentActivities[]>([]);
  const [activityError, setActivityError] = useState('');

  useEffect(() => {
    async function getRecentActivity() {
      try {
        const activityData = await getRecentActivities();
        setActivities(activityData.activities);
      } catch(err) {
        console.error(err);
        setActivityError("Error getting recent activities");
      }
    }

    void getRecentActivity();
  }, []);

  return {
    activities,
    activityError,
  };
}
