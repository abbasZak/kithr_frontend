
import { Building2, Eye, Pencil, Trash2 } from 'lucide-react';
import { iconButtonClass } from '@/components/ui/styles.ts';
import type { Department } from '@/config/globalTypes/KithrType';

interface DepartmentTableProps {
  departments: Department[];
}

function DepartmentTable({ departments }: DepartmentTableProps) {
  return (
    <div className="panel overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="border-b border-line">
            <tr className="text-xs font-semibold text-muted">
              <th className="px-5 py-4">Department</th>
              <th className="px-5 py-4">Manager</th>
              <th className="px-5 py-4">Employees</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-line">
            {departments.length > 0 ? (
              departments.map((department) => (
                <tr key={department.id} className="hover:bg-canvas">
                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-ink">
                      {department.name}
                    </p>
                    <p className="mt-1 max-w-xs truncate text-xs text-muted">
                      {department.description}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-body">
                    {department.manager}
                  </td>

                  <td className="px-5 py-4 text-sm text-body">
                    {department.employees}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        department.status === 'Active'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {department.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label={`View ${department.name}`}
                        className={iconButtonClass}
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        type="button"
                        aria-label={`Edit ${department.name}`}
                        className={iconButtonClass}
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        type="button"
                        aria-label={`Delete ${department.name}`}
                        className={`${iconButtonClass} hover:bg-red-50 hover:text-red-700`}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-5 py-12 text-center">
                  <Building2 size={28} aria-hidden="true" className="mx-auto text-muted" />
                  <p className="mt-3 text-sm font-medium text-body">
                    No departments found
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Add a department to get started.
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="border-t border-line px-5 py-4">
        <p className="text-xs text-muted">
          {departments.length} {departments.length === 1 ? 'department' : 'departments'}
        </p>
      </div>
    </div>
  );
}

export default DepartmentTable;
