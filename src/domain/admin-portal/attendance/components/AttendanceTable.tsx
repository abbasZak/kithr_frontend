
import { Eye } from 'lucide-react';
import type { Attendance } from '../types/AttendanceType.ts';
import { formatTime } from '../utils/attendanceFormat.ts';

interface AttendanceTableProps {
  records: Attendance[] | null;
  error: string;
  isFiltering: boolean;
  onExport: () => void;
  onView: (record: Attendance) => void;
}

const statusStyles: Record<string, string> = {
  'Checked Out': 'bg-blue-50 text-blue-700',
  Present: 'bg-emerald-50 text-emerald-700',
  Late: 'bg-amber-50 text-amber-700',
  Absent: 'bg-red-50 text-red-700',
};

function AttendanceTable({
  records,
  error,
  isFiltering,
  onExport,
  onView,
}: AttendanceTableProps) {
  // Shown in place of the rows when there are none to display
  const message =
    error ||
    (!records && 'Loading attendance...') ||
    (records?.length === 0 &&
      (isFiltering ? 'No employees match your filters.' : 'No employees found.'));

  return (
    <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">

      <div className="flex items-center justify-between border-b border-[#E2E8F0] px-5 py-4">
        <div>
          <h3 className="font-semibold text-[#142D4E]">
            Employee Attendance
          </h3>
          <p className="mt-1 text-xs text-[#64748B]">
            Daily attendance records for all employees
          </p>
        </div>

        <button
          type="button"
          onClick={onExport}
          disabled={!records?.length}
          className="rounded-lg border border-[#E2E8F0] px-4 py-2 text-sm font-medium text-[#142D4E] hover:bg-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-50"
        >
          Export
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-[#F8FAFC]">
            <tr className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
              <th className="px-5 py-4">Employee</th>
              <th className="px-5 py-4">Department</th>
              <th className="px-5 py-4">Check In</th>
              <th className="px-5 py-4">Check Out</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#E2E8F0]">
            {message && (
              <tr>
                <td
                  colSpan={6}
                  role={error ? 'alert' : 'status'}
                  className={`px-5 py-10 text-center text-sm ${error ? 'text-red-700' : 'text-[#64748B]'}`}
                >
                  {message}
                </td>
              </tr>
            )}

            {records?.map((record) => (
              <tr key={record.employee_id} className="hover:bg-[#F8FAFC]">
                <td className="px-5 py-4">
                  <p className="text-sm font-semibold text-[#142D4E]">
                    {record.employee_name}
                  </p>
                </td>

                <td className="px-5 py-4 text-sm text-[#334155]">
                  {record.department_name ?? 'Not assigned'}
                </td>

                <td className="px-5 py-4 text-sm text-[#334155]">
                  {formatTime(record.check_in)}
                </td>

                <td className="px-5 py-4 text-sm text-[#334155]">
                  {formatTime(record.check_out)}
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${statusStyles[record.status]}`}
                  >
                    {record.status}
                  </span>
                </td>

                <td className="px-5 py-4">
                  <button
                    type="button"
                    onClick={() => onView(record)}
                    aria-label={`View ${record.employee_name} attendance`}
                    className="rounded-lg p-2 text-[#64748B] hover:bg-[#E0F2F1] hover:text-[#0D9488]"
                  >
                    <Eye size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {records && (
        <p className="border-t border-[#E2E8F0] px-5 py-4 text-xs text-[#64748B]">
          Total employees: {records.length}
        </p>
      )}
    </div>
  );
}

export default AttendanceTable;
    