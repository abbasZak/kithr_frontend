import { inputClass, labelClass } from '@/components/ui/styles.ts';
import Modal from '../../employees/components/Modal';
import { useRoleForm } from '../hooks/useRoleForm';
import type { Permission, Role } from '../types/role';
import { groupByArea } from '../utils/permissionAreas';
import CheckOption from './CheckOption';
import FormActions from './FormActions';

interface RoleFormModalProps {
  /* Leave out to add a new role. */
  role?: Role;
  allPermissions: Permission[];
  onClose: () => void;
  onSaved: (message: string) => void;
}

function RoleFormModal({ role, allPermissions, onClose, onSaved }: RoleFormModalProps) {
  const {
    name,
    setName,
    description,
    setDescription,
    permissions,
    togglePermission,
    isSubmitting,
    submitError,
    handleSubmit,
  } = useRoleForm({ role, allPermissions, onSaved });

  return (
    <Modal title={role ? 'Edit role' : 'Add role'} onClose={onClose} wide>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="role-name" className={labelClass}>
            Role name
          </label>
          <input
            id="role-name"
            required
            maxLength={100}
            value={name}
            onChange={(event) => setName(event.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="role-description" className={labelClass}>
            Description <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="role-description"
            maxLength={200}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            className={inputClass}
          />
        </div>

        <fieldset>
          <legend className="text-sm font-semibold text-ink">
            What people with this role can do
          </legend>
          <div className="mt-4 space-y-5">
            {groupByArea(allPermissions).map(({ label, icon: Icon, permissions: options }) => (
              <div key={label} role="group" aria-label={label}>
                <p className="flex items-center gap-2 text-sm font-medium text-body">
                  <Icon size={16} aria-hidden="true" className="text-leaf" />
                  {label}
                </p>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {options.map((permission) => (
                    <CheckOption
                      key={permission.name}
                      label={permission.description}
                      checked={permissions.includes(permission.name)}
                      onChange={() => togglePermission(permission)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </fieldset>

        <FormActions
          error={submitError}
          isBusy={isSubmitting}
          label={role ? 'Save changes' : 'Add role'}
          busyLabel="Saving..."
          onCancel={onClose}
        />
      </form>
    </Modal>
  );
}

export default RoleFormModal;
