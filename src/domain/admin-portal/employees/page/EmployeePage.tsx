import { useEffect, useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { toast } from 'sonner';
import type { Department } from '@/config/globalTypes/KithrType';
import { getDepartments } from '../../department/service/departmentService';
import DeleteEmployeeModal from '../components/DeleteEmployeeModal';
import EmployeeFormModal from '../components/EmployeeFormModal';
import EmployeeTable from '../components/EmployeeTable';
import EmployeeViewModal from '../components/EmployeeViewModal';
import { getEmployees, getErrorMessage } from '../service/employeeService';
import type { Employee, EmployeePageResult } from '../types/employee';

type OpenModal =
  | { type: 'add'; departments: Department[] }
  | { type: 'edit'; employee: Employee; departments: Department[] }
  | { type: 'view' | 'delete'; employee: Employee };

const pagerClass =
  'rounded-lg border border-[#E2E8F0] px-4 py-2 text-sm font-medium text-[#334155] ' +
  'hover:bg-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-50';

function EmployeePage() {
  const [searchText, setSearchText] = useState('');
  // Everything that decides which rows to load. A new object triggers a reload.
  const [query, setQuery] = useState({ search: '', page: 1 });
  const [result, setResult] = useState<EmployeePageResult | null>(null);
  const [loadError, setLoadError] = useState('');
  const [modal, setModal] = useState<OpenModal | null>(null);

  // Wait for a pause in typing before searching
  useEffect(() => {
    const search = searchText.trim();
    const timeoutId = window.setTimeout(() => {
      setQuery((current) => (current.search === search ? current : { search, page: 1 }));
    }, 300);

    return () => window.clearTimeout(timeoutId);
  }, [searchText]);

  useEffect(() => {
    let active = true;

    getEmployees(query.search, query.page)
      .then((loaded) => {
        if (!active) return;
        setResult(loaded);
        setLoadError('');
      })
      .catch((error) => {
        if (active) {
          setLoadError(getErrorMessage(error, 'Unable to load employees. Please try again.'));
        }
      });

    return () => {
      active = false;
    };
  }, [query]);

  const reload = () => setQuery((current) => ({ ...current }));
  const closeModal = () => setModal(null);

  // Departments are loaded each time so the form always offers the current list
  const openForm = async (employee?: Employee) => {
    try {
      const departments = await getDepartments();
      setModal(employee ? { type: 'edit', employee, departments } : { type: 'add', departments });
    } catch (error) {
      toast.error(getErrorMessage(error, 'Unable to load departments. Please try again.'));
    }
  };

  const handleSaved = (message: string) => {
    toast.success(message);
    closeModal();
    reload();
  };

  const handleDeleted = (employee: Employee) => {
    toast.success(`${employee.name} was deleted.`);
    closeModal();
    // Step back if that was the last person on this page
    if (result?.data.length === 1 && query.page > 1) {
      setQuery({ ...query, page: query.page - 1 });
    } else {
      reload();
    }
  };

  const pagination = result?.pagination;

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
