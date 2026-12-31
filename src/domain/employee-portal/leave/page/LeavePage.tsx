import { useState } from 'react';
import LoadError from '../../../admin-portal/leave/components/LoadError';
import { getToday } from '../../../admin-portal/leave/utils/leaveCalendar';
import LeaveBalances from '../components/LeaveBalances';
import LeaveRequestForm from '../components/LeaveRequestForm';
import MyLeaveTable from '../components/MyLeaveTable';
import { useMyLeaveBalances, useMyLeaveRequests } from '../hooks/useMyLeave';

function EmployeeLeavePage() {
  const thisYear = getToday().slice(0, 4);
  const [year, setYear] = useState(thisYear);
  const [isRequesting, setIsRequesting] = useState(false);
  const balances = useMyLeaveBalances(year);
  const requests = useMyLeaveRequests();

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold text-[#142D4E]">Leave</h1>
          <p className="mt-1 text-sm text-[#64748B]">
            See what you have left and ask for time off.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsRequesting(true)}
          className="rounded-lg bg-[#142D4E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1E416B]"
        >
          Request leave
        </button>
      </div>

      <section
        aria-labelledby="balances-title"
        className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6"
      >
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 id="balances-title" className="text-lg font-bold text-[#142D4E]">Leave balance</h2>
          <div role="group" aria-label="Year" className="flex gap-1">
            {[thisYear, String(Number(thisYear) + 1)].map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={year === value}
                onClick={() => setYear(value)}
                className={`rounded-lg px-3 py-1.5 text-sm font-semibold tabular-nums transition ${
                  year === value ? 'bg-[#E8EDF4] text-[#142D4E]' : 'text-[#64748B] hover:text-[#142D4E]'
                }`}
              >
                {value}
              </button>
            ))}
          </div>
        </div>
        {balances.loadError && <LoadError message={balances.loadError} onRetry={balances.reload} />}
        {!balances.data && !balances.loadError && (
          <p className="text-sm text-[#64748B]" role="status">Loading your balance...</p>
        )}
        {balances.data && <LeaveBalances balances={balances.data} />}
      </section>

      <section
        aria-labelledby="requests-title"
        className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white"
      >
        <h2
          id="requests-title"
          className="border-b border-[#E2E8F0] px-5 py-4 text-lg font-bold text-[#142D4E]"
        >
          Your requests
        </h2>
        {requests.loadError && (
          <div className="p-5">
            <LoadError message={requests.loadError} onRetry={requests.reload} />
          </div>
        )}
        {!requests.data && !requests.loadError && (
          <p className="p-5 text-sm text-[#64748B]" role="status">Loading your requests...</p>
        )}
        {requests.data && <MyLeaveTable requests={requests.data} onChanged={requests.reload} />}
      </section>

      {isRequesting && (
        <LeaveRequestForm
          onClose={() => setIsRequesting(false)}
          onCreated={() => {
            setIsRequesting(false);
            requests.reload();
          }}
        />
      )}
    </div>
  );
}

export default EmployeeLeavePage;
