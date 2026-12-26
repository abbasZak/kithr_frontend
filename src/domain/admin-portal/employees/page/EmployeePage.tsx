import { Plus, Search } from 'lucide-react';
import DeleteEmployeeModal from '../components/DeleteEmployeeModal';
import EmployeeFormModal from '../components/EmployeeFormModal';
import EmployeeTable from '../components/EmployeeTable';
import EmployeeViewModal from '../components/EmployeeViewModal';
import { useEmployees } from '../hooks/useEmployees';

const pagerClass =
  'rounded-lg border border-[#E2E8F0] px-4 py-2 text-sm font-medium text-[#334155] ' +
  'hover:bg-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-50';

function EmployeePage() {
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
    handleDeleted,
  } = useEmployees();

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#142D4E]">Employees</h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Add, find and update the people in your organization.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openForm()}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#142D4E] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#1E416B]"
        >
          <Plus size={18} />
          Add employee
        </button>
      </div>

      {loadError && (
        <div
          role="alert"
          className="flex items-center justify-between gap-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {loadError}
          <button type="button" onClick={reload} className="font-semibold underline">
            Try again
          </button>
        </div>
      )}

      {!result && !loadError && (
        <p className="text-sm text-[#64748B]" role="status">Loading employees...</p>
      )}

      {result && pagination && (
        <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
          <div className="border-b border-[#E2E8F0] p-5">
            <div className="relative max-w-sm">
              <Search
                size={18}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]"
              />
              <input
                type="search"
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
                placeholder="Search by name or email"
                aria-label="Search employees by name or email"
                className="w-full rounded-lg border border-[#E2E8F0] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/10"
              />
            </div>
          </div>

          <EmployeeTable
            employees={result.data}
            isSearching={query.search !== ''}
            onView={(employee) => setModal({ type: 'view', employee })}
            onEdit={openForm}
            onDelete={(employee) => setModal({ type: 'delete', employee })}
          />

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] px-5 py-4">
            <p className="text-sm text-[#64748B]" role="status">
              {pagination.total} {pagination.total === 1 ? 'employee' : 'employees'}
              {pagination.totalPages > 1 &&
                `, page ${pagination.currentPage} of ${pagination.totalPages}`}
            </p>
            {pagination.totalPages > 1 && (
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={!pagination.hasPrevPage}
                  onClick={() => setQuery({ ...query, page: pagination.currentPage - 1 })}
                  className={pagerClass}
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={!pagination.hasNextPage}
                  onClick={() => setQuery({ ...query, page: pagination.currentPage + 1 })}
                  className={pagerClass}
                >
                  Next
                </button>
              </div>
            )}
          </div>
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
          onEdit={() => openForm(modal.employee)}
        />
      )}
      {modal?.type === 'delete' && (
        <DeleteEmployeeModal
          employee={modal.employee}
          onClose={closeModal}
          onDeleted={() => handleDeleted(modal.employee)}
        />
      )}
    </div>
  );
}

export default EmployeePage;
