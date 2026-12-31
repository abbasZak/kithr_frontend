import type { ReactNode } from 'react';
import { Link, Navigate } from 'react-router-dom';
import useAuth from '@/hooks/useAuth.ts';
import LoadError from '../../../admin-portal/leave/components/LoadError';
import { useApiData } from '../../shared/hooks/useApiData';
import { hasEmployeeRecord } from '../service/onboardingService';

/* Admins without an employee record fill in their details before seeing employee pages. */
function AdminGate({ children }: { children: ReactNode }) {
  const record = useApiData(hasEmployeeRecord, 'me', 'Unable to open your employee view. Please try again.');

  if (record.data === false) return <Navigate to="/employee/onboarding" replace />;
  if (record.data) return children;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-5 bg-[#F4F7F9] p-6 text-[#1E2A3F]">
      {record.loadError ? (
        <>
          <LoadError message={record.loadError} onRetry={record.reload} />
          <Link to="/admin/dashboard" className="text-sm font-semibold text-leaf hover:underline">
            Back to admin
          </Link>
        </>
      ) : (
        <p role="status" className="text-sm text-[#64748B]">Opening your employee view...</p>
      )}
    </main>
  );
}

function EmployeeRecordGate({ children }: { children: ReactNode }) {
  const { user } = useAuth();

  return user?.role === 'employee' ? children : <AdminGate>{children}</AdminGate>;
}

export default EmployeeRecordGate;
