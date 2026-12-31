
import { Plus } from 'lucide-react';

import PageHeader from '@/components/ui/PageHeader.tsx';
import { buttonClass } from '@/components/ui/styles.ts';
import { can } from '@/config/access.ts';
import useAuth from '@/hooks/useAuth.ts';
import DepartmentModal from '../components/DepartmentModal';
import DepartmentStats from '../components/DepartmentStats';
import DepartmentTable from '../components/DepartmentTable';
import { useDepartments } from '../hooks/useDepartments';

function DepartmentPage() {
  const { user } = useAuth();
  const {
    departments,
    isModalOpen,
    setIsModalOpen,
    isLoading,
    loadError,
    totalEmployees,
    activeDepartments,
    inactiveDepartments,
    handleAddDepartment,
  } = useDepartments();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Departments"
        description="Create, view and manage your organization’s departments."
      >
        {can(user, 'department.create') && (
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className={buttonClass('primary')}
          >
            <Plus size={17} aria-hidden="true" />
            Add department
          </button>
        )}
      </PageHeader>

      {/* Statistics */}
      <DepartmentStats
        totalDepartments={departments.length}
        totalEmployees={totalEmployees}
        activeDepartments={activeDepartments}
        inactiveDepartments={inactiveDepartments}
      />

      {loadError && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {loadError}
        </p>
      )}

      {isLoading && (
        <p className="text-sm text-muted" role="status">
          Loading departments...
        </p>
      )}

      {/* Department Table */}
      {!isLoading && <DepartmentTable departments={departments} />}

      {/* Add Department Modal */}
      {isModalOpen && (
        <DepartmentModal
          onClose={() => setIsModalOpen(false)}
          onAddDepartment={handleAddDepartment}
        />
      )}
    </div>
  );
}

export default DepartmentPage;
