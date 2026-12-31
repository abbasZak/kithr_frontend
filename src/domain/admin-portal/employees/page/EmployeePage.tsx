import { Plus } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader.tsx';
import Pager from '@/components/ui/Pager.tsx';
import SearchField from '@/components/ui/SearchField.tsx';
import Tabs from '@/components/ui/Tabs.tsx';
import { buttonClass } from '@/components/ui/styles.ts';
import { can } from '@/config/access.ts';
import useAuth from '@/hooks/useAuth.ts';
import LoadError from '../../leave/components/LoadError';
import DeleteEmployeeModal from '../components/DeleteEmployeeModal';
import EmployeeFormModal from '../components/EmployeeFormModal';
import EmployeeTable from '../components/EmployeeTable';
import EmployeeViewModal from '../components/EmployeeViewModal';
import { useEmployees } from '../hooks/useEmployees';
import type { StatusFilter } from '../types/employee';
import { employeeStatuses } from '../utils/employeeStatus';

const filters: StatusFilter[] = ['all', ...employeeStatuses];

function EmployeePage() {
  const { user } = useAuth();
  const {
    searchText,
    setSearchText,
    query,
    setQuery,
    result,
    pagination,
    loadError,
    modal,
    setModal,
    reload,
    closeModal,
    openForm,
    handleSaved,
  } = useEmployees();

  const countFor = (status: StatusFilter) => {
    if (!result) return undefined;
    return status === 'all'
      ? Object.values(result.statusCounts).reduce((sum, count) => sum + count, 0)
      : result.statusCounts[status];
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Employees"
        description="Add, find and update the people in your organization."
      >
        {can(user, 'employees.create') && (
          <button type="button" onClick={() => openForm()} className={buttonClass('primary')}>
            <Plus size={17} aria-hidden="true" />
            Add employee
          </button>
        )}
      </PageHeader>

      {loadError && <LoadError message={loadError} onRetry={reload} />}

      {!result && !loadError && (
        <p className="text-sm text-muted" role="status">Loading employees...</p>
      )}

      {result && pagination && (
        <div className="panel overflow-hidden">
          <div className="flex flex-col gap-4 border-b border-line p-4 2xl:flex-row 2xl:items-center 2xl:justify-between">
            <Tabs
              label="Filter by status"
              value={query.status}
              options={filters.map((status) => ({
                value: status,
                label: status === 'all' ? 'All' : status,
                count: countFor(status),
              }))}
              onChange={(status) => setQuery({ ...query, status, page: 1 })}
            />
            <SearchField
              value={searchText}
              onChange={setSearchText}
              label="Search employees by name or email"
              placeholder="Search by name or email"
            />
          </div>

          <EmployeeTable
            employees={result.data}
            status={query.status}
            isSearching={query.search !== ''}
            onView={(employee) => setModal({ type: 'view', employee })}
            onEdit={openForm}
            onDelete={(employee) => setModal({ type: 'delete', employee })}
          />

          <Pager
            summary={`${pagination.total} ${pagination.total === 1 ? 'employee' : 'employees'}`}
            page={pagination.currentPage}
            totalPages={pagination.totalPages}
            onChange={(page) => setQuery({ ...query, page })}
          />
        </div>
      )}

      {(modal?.type === 'add' || modal?.type === 'edit') && (
        <EmployeeFormModal
          employee={modal.type === 'edit' ? modal.employee : undefined}
          departments={modal.departments}
          onClose={closeModal}
          onSaved={handleSaved}
        />
      )}
      {modal?.type === 'view' && (
        <EmployeeViewModal
          employee={modal.employee}
          onClose={closeModal}
          onEdit={can(user, 'employees.update') ? () => openForm(modal.employee) : undefined}
        />
      )}
      {modal?.type === 'delete' && (
        <DeleteEmployeeModal
          employee={modal.employee}
          onClose={closeModal}
          onDeleted={() => handleSaved(`${modal.employee.name} was deleted.`)}
        />
      )}
    </div>
  );
}

export default EmployeePage;
