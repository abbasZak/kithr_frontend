import { Eye, Pencil, Trash2 } from 'lucide-react';
import Avatar from '@/components/ui/Avatar.tsx';
import { iconButtonClass } from '@/components/ui/styles.ts';
import { can } from '@/config/access.ts';
import useAuth from '@/hooks/useAuth.ts';
import type { Employee, StatusFilter } from '../types/employee';
import EmployeeStatusBadge from './EmployeeStatusBadge';

/* Shown when nobody has the chosen status. */
const emptyMessages: Record<StatusFilter, { title: string; hint: string }> = {
  all: { title: 'No employees yet', hint: 'Add your first employee to get started.' },
  Invited: { title: 'No open invitations', hint: 'People you add stay here until they accept.' },
  Onboarding: { title: 'Nobody is onboarding', hint: 'People move here when they accept their invitation.' },
  Probation: { title: 'Nobody is on probation', hint: 'Edit an employee to change their status.' },
  Active: { title: 'No active employees', hint: 'Edit an employee to change their status.' },
  Inactive: { title: 'No inactive employees', hint: 'Edit an employee to change their status.' },
  Exited: { title: 'Nobody has left', hint: 'Edit an employee to change their status.' },
};

interface EmployeeTableProps {
  employees: Employee[];
  status: StatusFilter;
  isSearching: boolean;
  onView: (employee: Employee) => void;
  onEdit: (employee: Employee) => void;
  onDelete: (employee: Employee) => void;
}

function EmployeeTable({
  employees,
  status,
  isSearching,
  onView,
  onEdit,
  onDelete,
}: EmployeeTableProps) {
  const { user } = useAuth();
  if (employees.length === 0) {
    return (
      <div className="px-5 py-12 text-center">
        <p className="text-sm font-medium text-body">
          {isSearching ? 'No employees match your search' : emptyMessages[status].title}
        </p>
        <p className="mt-1 text-sm text-muted">
          {isSearching ? 'Try a different name or email.' : emptyMessages[status].hint}
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm text-body">
        <thead className="border-b border-line">
          <tr className="text-xs font-semibold text-muted">
            <th scope="col" className="px-5 py-4">Employee</th>
            <th scope="col" className="px-5 py-4">Phone</th>
            <th scope="col" className="px-5 py-4">Department</th>
            <th scope="col" className="px-5 py-4">Status</th>
            <th scope="col" className="px-5 py-4">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-line">
          {employees.map((employee) => (
            <tr key={employee.id} className="hover:bg-canvas">
              <td className="px-5 py-4">
                <div className="flex items-center gap-3">
                  <Avatar name={employee.name} />
                  <div className="min-w-0">
                    <p className="font-semibold text-ink">{employee.name}</p>
                    <p className="mt-0.5 text-xs text-muted">{employee.email}</p>
                  </div>
                </div>
              </td>
              <td className="whitespace-nowrap px-5 py-4">{employee.phone ?? 'Not provided'}</td>
              <td className="px-5 py-4">{employee.departmentName ?? 'Not assigned'}</td>
              <td className="px-5 py-4"><EmployeeStatusBadge status={employee.status} /></td>
              <td className="px-5 py-4">
                <div className="flex items-center gap-2">
                  {can(user, 'employees.viewDetails') && (
                    <button
                      type="button"
                      onClick={() => onView(employee)}
                      aria-label={`View ${employee.name}`}
                      className={iconButtonClass}
                    >
                      <Eye size={17} />
                    </button>
                  )}
                  {can(user, 'employees.update') && (
                    <button
                      type="button"
                      onClick={() => onEdit(employee)}
                      aria-label={`Edit ${employee.name}`}
                      className={iconButtonClass}
                    >
                      <Pencil size={17} />
                    </button>
                  )}
                  {can(user, 'employees.delete') && (
                    <button
                      type="button"
                      onClick={() => onDelete(employee)}
                      aria-label={`Delete ${employee.name}`}
                      className={`${iconButtonClass} hover:bg-red-50 hover:text-red-700`}
                    >
                      <Trash2 size={17} />
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeTable;
