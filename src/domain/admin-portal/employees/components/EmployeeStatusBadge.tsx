import type { EmployeeStatus } from '../types/employee';

const statusStyles: Record<EmployeeStatus, string> = {
  Invited: 'bg-sky-50 text-sky-800',
  Onboarding: 'bg-violet-50 text-violet-800',
  Probation: 'bg-amber-50 text-amber-800',
  Active: 'bg-emerald-50 text-emerald-700',
  Inactive: 'bg-slate-100 text-slate-600',
  Exited: 'bg-red-50 text-red-700',
};

function EmployeeStatusBadge({ status }: { status: EmployeeStatus }) {
  return (
    <span
      className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${statusStyles[status]}`}
    >
      {status}
    </span>
  );
}

export default EmployeeStatusBadge;
