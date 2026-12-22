
import { Eye, Pencil, Trash2 } from 'lucide-react';
import type { Department } from '@/config/globalTypes/KithrType';

interface DepartmentTableProps {
  departments: Department[];
}

function DepartmentTable({ departments }: DepartmentTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">

      <div className="border-b border-[#E2E8F0] px-5 py-5">
        <h3 className="font-semibold text-[#142D4E]">
          All Departments
        </h3>
        <p className="mt-1 text-xs text-[#64748B]">
          View and manage your organization's departments.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-[#F8FAFC]">
            <tr className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
              <th className="px-5 py-4">Department</th>
              <th className="px-5 py-4">Manager</th>
              <th className="px-5 py-4">Employees</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#E2E8F0]">
            {departments.length > 0 ? (
              departments.map((department) => (
                <tr key={department.id} className="hover:bg-[#F8FAFC]">
                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-[#142D4E]">
                      {department.name}
                    </p>
                    <p className="mt-1 max-w-xs truncate text-xs text-[#64748B]">
                      {department.description}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-[#334155]">
                    {department.manager}
                  </td>

                  <td className="px-5 py-4 text-sm text-[#334155]">
                    {department.employees}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        department.status === 'Active'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-red-50 text-red-700'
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
                        className="rounded-lg p-2 text-[#64748B] hover:bg-[#E0F2F1] hover:text-[#0D9488]"
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        type="button"
                        aria-label={`Edit ${department.name}`}
                        className="rounded-lg p-2 text-[#64748B] hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        type="button"
                        aria-label={`Delete ${department.name}`}
                        className="rounded-lg p-2 text-[#64748B] hover:bg-red-50 hover:text-red-600"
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
                  <Building2Placeholder />
                  <p className="mt-3 text-sm font-medium text-[#334155]">
                    No departments found
                  </p>
                  <p className="mt-1 text-xs text-[#64748B]">
                    Add a department to get started.
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="border-t border-[#E2E8F0] px-5 py-4">
        <p className="text-xs text-[#64748B]">
          Showing {departments.length} departments
        </p>
      </div>
    </div>
  );
}

function Building2Placeholder() {
  return (
    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F1F5F9] text-[#64748B]">
      <span className="text-xl">⌂</span>
    </div>
  );
}

export default DepartmentTable;
