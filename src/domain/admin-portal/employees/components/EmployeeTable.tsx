import { Eye, Pencil, Trash2 } from 'lucide-react';
import type { Employee } from '../types/employee';

interface EmployeeTableProps {
  employees: Employee[];
  isSearching: boolean;
  onView: (employee: Employee) => void;
  onEdit: (employee: Employee) => void;
  onDelete: (employee: Employee) => void;
}

function EmployeeTable({ employees, isSearching, onView, onEdit, onDelete }: EmployeeTableProps) {
  if (employees.length === 0) {
    return (
      <div className="px-5 py-12 text-center">
        <p className="text-sm font-medium text-[#334155]">
          {isSearching ? 'No employees match your search' : 'No employees yet'}
        </p>
        <p className="mt-1 text-sm text-[#64748B]">
          {isSearching ? 'Try a different name or email.' : 'Add your first employee to get started.'}
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm text-[#334155]">
        <thead className="bg-[#F8FAFC]">
          <tr className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
            <th scope="col" className="px-5 py-4">Employee</th>
            <th scope="col" className="px-5 py-4">Phone</th>
            <th scope="col" className="px-5 py-4">Department</th>
            <th scope="col" className="px-5 py-4">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-[#E2E8F0]">
          {employees.map((employee) => (
            <tr key={employee.id} className="hover:bg-[#F8FAFC]">
              <td className="px-5 py-4">
                <p className="font-semibold text-[#142D4E]">{employee.name}</p>
                <p className="mt-1 text-xs text-[#64748B]">{employee.email}</p>
              </td>
              <td className="whitespace-nowrap px-5 py-4">{employee.phone ?? 'Not provided'}</td>
              <td className="px-5 py-4">{employee.departmentName ?? 'Not assigned'}</td>
              <td className="px-5 py-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onView(employee)}
                    aria-label={`View ${employee.name}`}
                    className="rounded-lg p-2 text-[#64748B] hover:bg-[#E0F2F1] hover:text-[#0D9488]"
                  >
                    <Eye size={17} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onEdit(employee)}
                    aria-label={`Edit ${employee.name}`}
                    className="rounded-lg p-2 text-[#64748B] hover:bg-blue-50 hover:text-blue-600"
                  >
                    <Pencil size={17} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(employee)}
                    aria-label={`Delete ${employee.name}`}
                    className="rounded-lg p-2 text-[#64748B] hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 size={17} />
                  </button>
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
