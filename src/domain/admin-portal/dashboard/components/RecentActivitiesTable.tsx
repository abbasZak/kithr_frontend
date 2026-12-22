import {
  Activity,
  Clock,
  User,
  ArrowUpRight,
} from 'lucide-react';
import { getRecentActivities } from '../service/dashboardService.ts';
import type { RecentActivities } from '../types/dashboard.ts';

import { useEffect, useState } from 'react';

/* Green = additions, navy = changes, red = removals, slate = system-generated */
const actionStyles: Record<string, { badge: string; dot: string }> = {
  Created: { badge: 'bg-[#E7F6EF] text-[#0B6B49]', dot: 'bg-[#0F9D6B]' },
  Updated: { badge: 'bg-[#EEF1F6] text-[#1E2A3F]', dot: 'bg-[#1E2A3F]' },
  Deleted: { badge: 'bg-red-50 text-red-700', dot: 'bg-red-500' },
  Generated: { badge: 'bg-slate-100 text-slate-600', dot: 'bg-slate-400' },
};
function RecentActivitiesTable() {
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

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">

      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
        <div>
          <h3 className="text-base font-bold text-[#1E2A3F]">
            Recent activities
          </h3>

          <p className="mt-0.5 text-sm text-slate-500">
            Latest activities across your organization
          </p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF1F6]">
          <Activity size={18} className="text-[#1E2A3F]" />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">

          <thead className="bg-[#F7F8FB]">
            <tr>
              <th className="px-6 py-3 text-xs font-semibold text-slate-500">
                Activity
              </th>

              <th className="px-6 py-3 text-xs font-semibold text-slate-500">
                Action
              </th>

              <th className="px-6 py-3 text-xs font-semibold text-slate-500">
                Performed by
              </th>

              <th className="px-6 py-3 text-xs font-semibold text-slate-500">
                Date & time
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {activities.map((activity) => {
              const style = actionStyles[activity.action];
              const createdAt = new Date(activity.created_at);

              return (
                <tr
                  key={activity.id}
                  className="transition-colors hover:bg-[#F7F8FB]"
                >
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EEF1F6]">
                        <ArrowUpRight
                          size={16}
                          className="text-[#1E2A3F]"
                        />
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-[#1E2A3F]">
                          {activity.description}
                        </p>

                        <p className="text-xs text-slate-400">
                          {activity.entity_type}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-3.5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${style?.badge ?? ''}`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${style?.dot ?? ''}`}
                      />
                      {activity.action}
                    </span>
                  </td>

                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <User size={15} className="text-slate-400" />
                      User {activity.user_id}
                    </div>
                  </td>

                  <td className="whitespace-nowrap px-6 py-3.5">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Clock size={14} className="text-slate-400" />
                      <div>
                        <p className="font-medium text-slate-600">
                          {createdAt.toLocaleTimeString()}
                        </p>
                        <p className="text-slate-400">
                          {createdAt.toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>

        </table>
      </div>

      {/* Footer */}
      <div className="border-t border-slate-100 px-6 py-3">
        <p className="text-xs text-slate-400">
          {activityError || `Showing ${activities.length} recent activities`}
        </p>
      </div>

    </div>
  );
}

export default RecentActivitiesTable;