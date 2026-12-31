import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import LoadError from '../../../admin-portal/leave/components/LoadError';
import { getToday } from '../../../admin-portal/leave/utils/leaveCalendar';
import MonthSummary from '../components/MonthSummary';
import MonthTable from '../components/MonthTable';
import { useMyAttendance } from '../hooks/useMyAttendance';
import { addMonths, formatMonth } from '../utils/month';

const arrowClass =
  'rounded-lg border border-[#CBD5E1] bg-white p-2.5 text-[#142D4E] transition hover:bg-[#F1F5F9] ' +
  'disabled:cursor-not-allowed disabled:opacity-40';

function EmployeeAttendancePage() {
  const today = getToday();
  const currentMonth = today.slice(0, 7);
  const [month, setMonth] = useState(currentMonth);
  const { data: records, loadError, reload } = useMyAttendance(month);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold text-[#142D4E]">Attendance</h1>
          <p className="mt-1 text-sm text-[#64748B]">Your check-ins and hours, month by month.</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous month"
            onClick={() => setMonth(addMonths(month, -1))}
            className={arrowClass}
          >
            <ChevronLeft size={18} />
          </button>
          <p aria-live="polite" className="w-36 text-center text-sm font-semibold text-[#142D4E]">
            {formatMonth(month)}
          </p>
          <button
            type="button"
            aria-label="Next month"
            disabled={month >= currentMonth}
            onClick={() => setMonth(addMonths(month, 1))}
            className={arrowClass}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {loadError && <LoadError message={loadError} onRetry={reload} />}

      {!records && !loadError && (
        <p className="text-sm text-[#64748B]" role="status">Loading your attendance...</p>
      )}

      {records && (
        <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
          <div className="border-b border-[#E2E8F0] p-5 sm:p-6">
            <MonthSummary records={records} today={today} />
          </div>
          <MonthTable records={records} today={today} />
        </div>
      )}
    </div>
  );
}

export default EmployeeAttendancePage;
