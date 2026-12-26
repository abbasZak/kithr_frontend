import { CalendarDays } from 'lucide-react';

import AttendanceStats from '../components/AttendanceStats';
import { AttendanceFilters } from '../components/AttendanceFilters';
import AttendanceTable from '../components/AttendanceTable';
import AttendanceViewModal from '../components/AttendanceViewModal';
import { useAttendance } from '../hooks/useAttendance.ts';

function AttendancePage() {
  const {
    stats,
    isStatsLoading,
    statsError,
    attendanceError,
    isAttendanceLoading,
    filteredAttendance,
    isFiltering,
    search,
    setSearch,
    date,
    setDate,
    selectedDate,
    maxDate,
    status,
    setStatus,
    selectedRecord,
    setSelectedRecord,
    handleExport,
  } = useAttendance();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#142D4E]">
            Attendance Management
          </h1>

          <p className="mt-1 text-sm text-[#64748B]">
            Monitor and manage employee attendance records.
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm text-[#64748B]">
          <CalendarDays size={18} />
          <span>
            {selectedDate.toLocaleDateString(undefined, {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </span>
        </div>
      </div>

      {/* Error notice (non-blocking) */}
      {statsError && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700">
          {statsError}
        </div>
      )}

      {/* Statistics */}
      <AttendanceStats stats={stats} isLoading={isStatsLoading} />

      {/* Filters */}
      <AttendanceFilters
        search={search}
        date={date}
        maxDate={maxDate}
        status={status}
        onSearchChange={setSearch}
        onDateChange={setDate}
        onStatusChange={setStatus}
      />

      {/* Attendance Records */}
      <AttendanceTable
        records={isAttendanceLoading ? null : filteredAttendance}
        error={attendanceError}
        isFiltering={isFiltering}
        onExport={handleExport}
        onView={setSelectedRecord}
      />

      {selectedRecord && (
        <AttendanceViewModal
          record={selectedRecord}
          onClose={() => setSelectedRecord(null)}
        />
      )}
    </div>
  );
}

export default AttendancePage;