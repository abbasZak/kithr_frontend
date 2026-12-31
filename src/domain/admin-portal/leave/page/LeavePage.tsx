import { useState } from 'react';
import PageHeader from '@/components/ui/PageHeader.tsx';
import Tabs from '@/components/ui/Tabs.tsx';
import { can } from '@/config/access.ts';
import useAuth from '@/hooks/useAuth.ts';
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
  const { user } = useAuth();
  const canViewRequests = can(user, 'leaveRequest.view');
  const canCreateTypes = can(user, 'leaveType.create');
  const [chosenView, setView] = useState<View>('requests');
  const view = canViewRequests ? chosenView : 'types';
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
  } = useLeaveRequests(canViewRequests);
  const {
    leaveTypes,
    loadError: typesError,
    reload: reloadTypes,
    handleCreated,
  } = useLeaveTypes();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Leave"
        description={
          requests && counts.pending > 0
            ? `${counts.pending} ${counts.pending === 1 ? 'request needs' : 'requests need'} your decision.`
            : 'Review time off and set the leave your organization offers.'
        }
      >
        {canViewRequests && (
          <Tabs label="Leave sections" value={view} options={views} onChange={setView} />
        )}
      </PageHeader>

      {view === 'requests' && (
        <>
          {loadError && <LoadError message={loadError} onRetry={reload} />}

          {!requests && !loadError && (
            <p className="text-sm text-muted" role="status">Loading leave requests...</p>
          )}

          {requests && (
            <>
              <LeaveTimeline requests={requests} onSelect={setSelectedRequest} />

              <div className="panel overflow-hidden">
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
              <p className="text-sm text-muted" role="status">Loading leave types...</p>
            )}
            {leaveTypes && <LeaveTypeList leaveTypes={leaveTypes} />}
          </div>
          {canCreateTypes && <LeaveTypeForm onCreated={handleCreated} />}
        </div>
      )}

      {selectedRequest && requests && (
        <LeaveRequestPanel
          request={selectedRequest}
          requests={requests}
          leaveTypes={leaveTypes ?? []}
          canReview={can(user, 'leaveRequest.review')}
          onClose={() => setSelectedRequest(null)}
          onReviewed={handleReviewed}
        />
      )}
    </div>
  );
}

export default LeavePage;
