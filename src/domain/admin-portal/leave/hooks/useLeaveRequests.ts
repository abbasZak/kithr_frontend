import { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { getErrorMessage } from '../../employees/service/employeeService';
import { getLeaveRequests } from '../service/leaveService';
import type { LeaveRequest, LeaveStatus } from '../types/leave';

export type StatusFilter = LeaveStatus | 'all';

/* Pass false for people whose role doesn't include leave requests. */
export function useLeaveRequests(canView: boolean) {
  const [requests, setRequests] = useState<LeaveRequest[] | null>(null);
  const [loadError, setLoadError] = useState('');
  // Changing this number triggers a reload
  const [reloadCount, setReloadCount] = useState(0);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<StatusFilter>('all');
  const [selectedRequest, setSelectedRequest] = useState<LeaveRequest | null>(null);

  useEffect(() => {
    if (!canView) return;
    let active = true;

    getLeaveRequests()
      .then((loadedRequests) => {
        if (!active) return;
        setRequests(loadedRequests);
        setLoadError('');
      })
      .catch((error) => {
        if (active) {
          setLoadError(getErrorMessage(error, 'Unable to load leave requests. Please try again.'));
        }
      });

    return () => {
      active = false;
    };
  }, [canView, reloadCount]);

  const counts = useMemo(() => {
    const totals: Record<StatusFilter, number> = {
      all: 0,
      pending: 0,
      approved: 0,
      rejected: 0,
      cancelled: 0,
    };
    requests?.forEach((request) => {
      totals.all += 1;
      totals[request.status] += 1;
    });
    return totals;
  }, [requests]);

  const filteredRequests = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase();

    return (requests ?? [])
      .filter((request) => {
        const matchesSearch = [
          request.employee_name,
          request.department_name,
          request.leave_type_name,
        ].some((value) => (value ?? '').toLocaleLowerCase().includes(normalizedSearch));
        return matchesSearch && (status === 'all' || request.status === status);
      })
      // Requests that need a decision go first; the rest stay newest first
      .sort((a, b) => Number(b.status === 'pending') - Number(a.status === 'pending'));
  }, [requests, search, status]);

  const reload = () => setReloadCount((count) => count + 1);

  const handleReviewed = (reviewed: LeaveRequest) => {
    setRequests(
      (current) =>
        current?.map((request) => (request.id === reviewed.id ? reviewed : request)) ?? null
    );
    toast.success(`Leave request for ${reviewed.employee_name} was ${reviewed.status}.`);
    setSelectedRequest(null);
  };

  return {
    requests,
    filteredRequests,
    counts,
    loadError,
    reload,
    isFiltering: Boolean(search.trim()) || status !== 'all',
    search,
    setSearch,
    status,
    setStatus,
    selectedRequest,
    setSelectedRequest,
    handleReviewed,
  };
}
  