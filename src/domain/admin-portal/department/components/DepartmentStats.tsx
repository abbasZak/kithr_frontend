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
    { label: 'Departments', value: totalDepartments },
    { label: 'Active', value: activeDepartments },
    { label: 'Inactive', value: inactiveDepartments },
    { label: 'Employees', value: totalEmployees },
  ];

  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-5 rounded-2xl bg-pine px-6 py-5 text-white sm:grid-cols-4">
      {stats.map(({ label, value }) => (
        <div key={label} className="flex flex-col-reverse justify-end">
          <dt className="mt-1 text-sm text-emerald-100">{label}</dt>
          <dd className="font-display text-3xl font-semibold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default DepartmentStats;
