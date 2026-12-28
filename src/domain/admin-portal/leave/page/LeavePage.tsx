import { useState } from 'react';
import LeaveRequestPanel from '../components/LeaveRequestPanel';
import LeaveTable from '../components/LeaveTable';
import LeaveTimeline from '../components/LeaveTimeline';
import LeaveToolbar from '../components/LeaveToolbar';
import LeaveTypeForm from '../components/LeaveTypeForm';
import LeaveTypeList from '../components/LeaveTypeList';
import LoadError from '../components/LoadError';
import { useLeaveRequests } from '../hooks/useLeaveRequests';
import { useLeaveTypes } from '../hooks/useLeaveTypes';

type View = 'requests' | 'types';

const views: { value: View; label: string }[] = [
  { value: 'requests', label: 'Requests' },
  { value: 'types', label: 'Leave types' },
];

function LeavePage() {
  const [view, setView] = useState<View>('requests');
  const {
    requests,
    filteredRequests,
    counts,
    loadError,
    reload,
    isFiltering,
    search,
    setSearch,
    status,
    setStatus,
    selectedRequest,
    setSelectedRequest,
    handleReviewed,
  } = useLeaveRequests();
  const {
    leaveTypes,
    loadError: typesError,
    reload: reloadTypes,
    handleCreated,
  } = useLeaveTypes();

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] sm:flex-row sm:items-end">
        <div className="sm:pb-5">
          <h1 className="text-2xl font-bold text-[#142D4E]">Leave</h1>
          <p className="mt-1 text-sm text-[#64748B]">
            {requests && counts.pending > 0
              ? `${counts.pending} ${counts.pending === 1 ? 'request needs' : 'requests need'} your decision.`
              : 'Review time off and set the leave your organization offers.'}
          </p>
        </div>

        <div role="group" aria-label="Leave sections" className="flex gap-6">
          {views.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={view === value}
              onClick={() => setView(value)}
              className={`-mb-px border-b-2 pb-3 pt-2 text-sm font-semibold transition sm:pb-5 ${
                view === value
                  ? 'border-[#0F9D6B] text-[#142D4E]'
                  : 'border-transparent text-[#64748B] hover:text-[#142D4E]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {view === 'requests' && (
        <>
          {loadError && <LoadError message={loadError} onRetry={reload} />}

          {!requests && !loadError && (
            <p className="text-sm text-[#64748B]" role="status">Loading leave requests...</p>
          )}

          {requests && (
            <>
              <LeaveTimeline requests={requests} onSelect={setSelectedRequest} />

              <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
                <LeaveToolbar
                  counts={counts}
                  status={status}
                  search={search}
                  onStatusChange={setStatus}
                  onSearchChange={setSearch}
                />
                <LeaveTable
                  requests={filteredRequests}
                  isFiltering={isFiltering}
                  onSelect={setSelectedRequest}
                />
              </div>
            </>
          )}
        </>
      )}

      {view === 'types' && (
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="space-y-4">
            {typesError && <LoadError message={typesError} onRetry={reloadTypes} />}
            {!leaveTypes && !typesError && (
              <p className="text-sm text-[#64748B]" role="status">Loading leave types...</p>
            )}
            {leaveTypes && <LeaveTypeList leaveTypes={leaveTypes} />}
          </div>
          <LeaveTypeForm onCreated={handleCreated} />
        </div>
      )}

      {selectedRequest && requests && (
        <LeaveRequestPanel
          request={selectedRequest}
          requests={requests}
          leaveTypes={leaveTypes ?? []}
          onClose={() => setSelectedRequest(null)}
          onReviewed={handleReviewed}
        />
      )}
    </div>
  );
}

export default LeavePage;
