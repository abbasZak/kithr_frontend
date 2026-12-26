
import { X } from 'lucide-react';
import type { Department } from '@/config/globalTypes/KithrType';
import { useDepartmentForm } from '../hooks/useDepartmentForm';

interface DepartmentModalProps {
  onClose: () => void;
  onAddDepartment: (department: Department) => void;
}

function DepartmentModal({
  onClose,
  onAddDepartment,
}: DepartmentModalProps) {
  const {
    name,
    setName,
    description,
    setDescription,
    status,
    setStatus,
    managerSearch,
    selectedManager,
    managerOptions,
    isSearchingManagers,
    managerSearchError,
    isSubmitting,
    submitError,
    handleManagerSearch,
    selectManager,
    clearManager,
    handleSubmit,
  } = useDepartmentForm({ onClose, onAddDepartment });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg rounded-xl bg-white shadow-xl">

        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[#E2E8F0] px-6 py-5">
          <div>
            <h2 className="text-lg font-bold text-[#142D4E]">
              Add New Department
            </h2>
            <p className="mt-1 text-sm text-[#64748B]">
              Enter the details of the new department.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-[#64748B] hover:bg-[#F1F5F9]"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 p-6">

          <div>
            <label className="mb-2 block text-sm font-medium text-[#334155]">
              Department Name
            </label>
            <input
              type="text"
              required
              maxLength={120}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Engineering"
              className="w-full rounded-lg border border-[#E2E8F0] px-4 py-3 text-sm outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/10"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#334155]">
              Description
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the department's responsibilities..."
              className="w-full resize-none rounded-lg border border-[#E2E8F0] px-4 py-3 text-sm outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/10"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#334155]">
              Status
            </label>
            <select
              value={status}
              onChange={(event) => {
                const value = event.currentTarget.value;
                if (value === 'Active' || value === 'Inactive') {
                  setStatus(value);
                }
              }}
              className="w-full rounded-lg border border-[#E2E8F0] bg-white px-4 py-3 text-sm outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/10"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          <div>
            <label htmlFor="department-manager-search" className="mb-2 block text-sm font-medium text-[#334155]">
              Department Manager <span className="font-normal text-[#64748B]">(optional)</span>
            </label>
            {selectedManager ? (
              <div className="flex items-center justify-between rounded-lg border border-[#0D9488] bg-[#F0FDFA] px-4 py-3">
                <div>
                  <p className="text-sm font-medium text-[#142D4E]">{selectedManager.name}</p>
                  <p className="text-xs text-[#64748B]">{selectedManager.email}</p>
                </div>
                <button
                  type="button"
                  onClick={clearManager}
                  className="text-sm font-medium text-[#0D9488] hover:underline"
                >
                  Change
                </button>
              </div>
            ) : (
              <>
                <input
                  id="department-manager-search"
                  type="search"
                  autoComplete="off"
                  value={managerSearch}
                  onChange={(event) => handleManagerSearch(event.target.value)}
                  placeholder="Search employees by name or email"
                  className="w-full rounded-lg border border-[#E2E8F0] px-4 py-3 text-sm outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/10"
                />
                <div className="mt-2 max-h-40 overflow-y-auto rounded-lg border border-[#E2E8F0]">
                  {managerSearch.trim().length < 2 ? (
                    <p className="px-4 py-3 text-sm text-[#64748B]">
                      Enter at least 2 characters to search.
                    </p>
                  ) : isSearchingManagers ? (
                    <p className="px-4 py-3 text-sm text-[#64748B]" role="status">
                      Searching employees...
                    </p>
                  ) : managerSearchError ? (
                    <p className="px-4 py-3 text-sm text-red-700" role="alert">
                      {managerSearchError}
                    </p>
                  ) : managerOptions.length > 0 ? (
                    <ul role="listbox" aria-label="Employee search results">
                      {managerOptions.map((employee) => (
                        <li key={employee.id}>
                          <button
                            type="button"
                            role="option"
                            aria-selected={false}
                            onClick={() => selectManager(employee)}
                            className="w-full border-b border-[#E2E8F0] px-4 py-3 text-left last:border-0 hover:bg-[#F8FAFC]"
                          >
                            <span className="block text-sm font-medium text-[#142D4E]">
                              {employee.name}
                            </span>
                            <span className="block text-xs text-[#64748B]">
                              {employee.email}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="px-4 py-3 text-sm text-[#64748B]">
                      No employees found.
                    </p>
                  )}
                </div>
              </>
            )}
          </div>

          {submitError && (
            <p role="alert" className="text-sm text-red-700">
              {submitError}
            </p>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-3 border-t border-[#E2E8F0] pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[#E2E8F0] px-5 py-2.5 text-sm font-medium text-[#334155] hover:bg-[#F8FAFC]"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-lg bg-[#142D4E] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1E416B] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? 'Adding...' : 'Add Department'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default DepartmentModal;
