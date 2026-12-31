import { buttonClass, inputClass, labelClass } from '@/components/ui/styles.ts';
import type { Department } from '@/config/globalTypes/KithrType';
import Modal from '../../employees/components/Modal';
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
    <Modal title="Add department" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className={labelClass}>
            Name
          </label>
          <input
            type="text"
            required
            maxLength={120}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Engineering"
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>
            Description
          </label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the department's responsibilities..."
            className={`${inputClass} resize-none`}
          />
        </div>

        <div>
          <label className={labelClass}>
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
            className={inputClass}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div>
          <label htmlFor="department-manager-search" className={labelClass}>
            Manager <span className="font-normal text-muted">(optional)</span>
          </label>
          {selectedManager ? (
            <div className="flex items-center justify-between rounded-lg border border-leaf bg-mint/10 px-4 py-3">
              <div>
                <p className="text-sm font-medium text-ink">{selectedManager.name}</p>
                <p className="text-xs text-muted">{selectedManager.email}</p>
              </div>
              <button
                type="button"
                onClick={clearManager}
                className="text-sm font-medium text-leaf hover:underline"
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
                className={inputClass}
              />
              <div className="mt-2 max-h-40 overflow-y-auto rounded-lg border border-line">
                {managerSearch.trim().length < 2 ? (
                  <p className="px-4 py-3 text-sm text-muted">
                    Enter at least 2 characters to search.
                  </p>
                ) : isSearchingManagers ? (
                  <p className="px-4 py-3 text-sm text-muted" role="status">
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
                          className="w-full border-b border-line px-4 py-3 text-left last:border-0 hover:bg-canvas"
                        >
                          <span className="block text-sm font-medium text-ink">
                            {employee.name}
                          </span>
                          <span className="block text-xs text-muted">
                            {employee.email}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="px-4 py-3 text-sm text-muted">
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
        <div className="flex justify-end gap-3 border-t border-line pt-5">
          <button
            type="button"
            onClick={onClose}
            className={buttonClass('secondary')}
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className={buttonClass('primary')}
          >
            {isSubmitting ? 'Adding...' : 'Add department'}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default DepartmentModal;
