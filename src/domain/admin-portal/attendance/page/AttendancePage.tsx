import LoadError from '../../leave/components/LoadError';
import { parseDate } from '../../leave/utils/leaveFormat.ts';
import AttendanceDatePicker from '../components/AttendanceDatePicker';
import AttendancePanel from '../components/AttendancePanel';
import AttendanceSummary from '../components/AttendanceSummary';
import AttendanceTable from '../components/AttendanceTable';
import AttendanceToolbar from '../components/AttendanceToolbar';
import { useAttendance } from '../hooks/useAttendance.ts';
import { getDayRange } from '../utils/attendanceDay.ts';

function AttendancePage() {
  const {
    records,
    filteredRecords,
    counts,
    loadError,
    reload,
    date,
    today,
    isToday,
    changeDate,
    showPreviousDay,
    showNextDay,
    search,
    setSearch,
    arrival,
    setArrival,
    selectedRecord,
    setSelectedRecord,
    handleExport,
  } = useAttendance();

  // From every record, so the hours don't shift while filtering
  const range = getDayRange(records ?? [], isToday);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold text-[#142D4E]">Attendance</h1>
          <p className="mt-1 text-sm text-[#64748B]">
            {parseDate(date).toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            })}
          </p>
        </div>

        <AttendanceDatePicker
          date={date}
          today={today}
          onChange={changeDate}
          onPrevious={showPreviousDay}
          onNext={showNextDay}
        />
      </div>

      {loadError && <LoadError message={loadError} onRetry={reload} />}

      {!records && !loadError && (
        <p className="text-sm text-[#64748B]" role="status">Loading attendance...</p>
      )}

      {records && (
        <>
          <AttendanceSummary counts={counts} isToday={isToday} />

          <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
            <AttendanceToolbar
              counts={counts}
              arrival={arrival}
              search={search}
              canExport={filteredRecords.length > 0}
              onArrivalChange={setArrival}
              onSearchChange={setSearch}
              onExport={handleExport}
            />
            <AttendanceTable
              records={filteredRecords}
              range={range}
              isToday={isToday}
              isFiltering={Boolean(search.trim()) || arrival !== 'all'}
              onView={setSelectedRecord}
            />
          </div>
        </>
      )}

      {selectedRecord && (
        <AttendancePanel
          record={selectedRecord}
          date={date}
          range={range}
          isToday={isToday}
          onClose={() => setSelectedRecord(null)}
        />
      )}
    </div>
  );
}

export default AttendancePage;
