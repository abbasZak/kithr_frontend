
import { Building2, Users, UserCheck, UserX } from 'lucide-react';

interface DepartmentStatsProps {
  totalDepartments: number;
  totalEmployees: number;
  activeDepartments: number;
  inactiveDepartments: number;
}

function DepartmentStats({
  totalDepartments,
  totalEmployees,
  activeDepartments,
  inactiveDepartments,
}: DepartmentStatsProps) {
  const stats = [
    {
      title: 'Total Departments',
      value: totalDepartments,
      icon: Building2,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      title: 'Total Employees',
      value: totalEmployees,
      icon: Users,
      color: 'bg-emerald-50 text-emerald-600',
    },
    {
      title: 'Active Departments',
      value: activeDepartments,
      icon: UserCheck,
      color: 'bg-teal-50 text-teal-600',
    },
    {
      title: 'Inactive Departments',
      value: inactiveDepartments,
      icon: UserX,
      color: 'bg-red-50 text-red-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-xl border border-[#E2E8F0] bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-[#64748B]">
                  {stat.title}
                </p>
                <h2 className="mt-2 text-2xl font-bold text-[#142D4E]">
                  {stat.value}
                </h2>
              </div>

              <div className={`rounded-lg p-3 ${stat.color}`}>
                <Icon size={22} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default DepartmentStats;
