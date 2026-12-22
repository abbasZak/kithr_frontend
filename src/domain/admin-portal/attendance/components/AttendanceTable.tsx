
import { Eye } from 'lucide-react';

const attendanceRecords = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    department: 'Engineering',
    checkIn: '08:05 AM',
    checkOut: '05:10 PM',
    status: 'Checked Out',
  },
  {
    id: 2,
    name: 'Sarah Ahmed',
    email: 'sarah@example.com',
    department: 'Human Resources',
    checkIn: '08:30 AM',
    checkOut: '--',
    status: 'Present',
  },
  {
    id: 3,
    name: 'Michael James',
    email: 'michael@example.com',
    department: 'Finance',
    checkIn: '09:25 AM',
    checkOut: '--',
    status: 'Late',
  },
  {
    id: 4,
    name: 'Grace Williams',
    email: 'grace@example.com',
    department: 'Marketing',
    checkIn: '--',
    checkOut: '--',
    status: 'Absent',
  },
  {
    id: 5,
    name: 'David Johnson',
    email: 'david@example.com',
    department: 'Engineering',
    checkIn: '08:15 AM',
    checkOut: '04:45 PM',
    status: 'Checked Out',
  },
];

const statusStyles: Record<string, string> = {
  'Checked Out': 'bg-blue-50 text-blue-700',
  Present: 'bg-emerald-50 text-emerald-700',
  Late: 'bg-amber-50 text-amber-700',
  Absent: 'bg-red-50 text-red-700',
};

function AttendanceTable() {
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

        <button className="rounded-lg border border-[#E2E8F0] px-4 py-2 text-sm font-medium text-[#142D4E] hover:bg-[#F8FAFC]">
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
            {attendanceRecords.map((record) => (
              <tr key={record.id} className="hover:bg-[#F8FAFC]">
                <td className="px-5 py-4">
                  <p className="text-sm font-semibold text-[#142D4E]">
                    {record.name}
                  </p>
                  <p className="mt-1 text-xs text-[#64748B]">
                    {record.email}
                  </p>
                </td>

                <td className="px-5 py-4 text-sm text-[#334155]">
                  {record.department}
                </td>

                <td className="px-5 py-4 text-sm text-[#334155]">
                  {record.checkIn}
                </td>

                <td className="px-5 py-4 text-sm text-[#334155]">
                  {record.checkOut}
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[record.status]}`}
                  >
                    {record.status}
                  </span>
                </td>

                <td className="px-5 py-4">
                  <button
                    type="button"
                    aria-label={`View ${record.name} attendance`}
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

      <div className="flex items-center justify-between border-t border-[#E2E8F0] px-5 py-4">
        <p className="text-xs text-[#64748B]">
          Showing 5 of 248 employees
        </p>

        <div className="flex gap-2">
          <button className="rounded-lg border border-[#E2E8F0] px-3 py-1.5 text-xs text-[#64748B]">
            Previous
          </button>

          <button className="rounded-lg bg-[#142D4E] px-3 py-1.5 text-xs text-white">
            1
          </button>

          <button className="rounded-lg border border-[#E2E8F0] px-3 py-1.5 text-xs text-[#64748B]">
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default AttendanceTable;
    