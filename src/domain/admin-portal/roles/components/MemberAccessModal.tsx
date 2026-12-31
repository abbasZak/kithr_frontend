import Modal from '../../employees/components/Modal';
import { useMemberAccess } from '../hooks/useMemberAccess';
import type { Member, Role } from '../types/role';
import CheckOption from './CheckOption';
import FormActions from './FormActions';

interface MemberAccessModalProps {
  member: Member;
  roles: Role[];
  onClose: () => void;
  onSaved: (message: string) => void;
}

const describePermissions = (role: Role) =>
  role.permissions.length === 0
    ? 'No permissions yet, so it doesn’t give any access'
    : role.description ??
      `${role.permissions.length} ${role.permissions.length === 1 ? 'permission' : 'permissions'}`;

function MemberAccessModal({ member, roles, onClose, onSaved }: MemberAccessModalProps) {
  const { isAdmin, setIsAdmin, roleIds, toggleRole, isSubmitting, submitError, handleSubmit } =
    useMemberAccess({ member, onSaved });

  return (
    <Modal title={`Access for ${member.name}`} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-5">
        <CheckOption
          label="Administrator"
          hint="Can do everything in the admin portal, except manage roles and access."
          checked={isAdmin}
          onChange={() => setIsAdmin(!isAdmin)}
        />

        <fieldset>
          <legend className="text-sm font-semibold text-ink">Roles</legend>
          <p className="mt-1 text-sm text-muted">
            {isAdmin
              ? 'Administrators already have all of this access. Roles apply if you remove it.'
              : 'Each role opens only the parts of the admin portal it allows.'}
          </p>
          <div className="mt-3 space-y-2">
            {roles.length === 0 && (
              <p className="text-sm text-muted">You don’t have any roles yet.</p>
            )}
            {roles.map((role) => (
              <CheckOption
                key={role.id}
                label={role.name}
                hint={describePermissions(role)}
                checked={roleIds.includes(role.id)}
                onChange={() => toggleRole(role.id)}
              />
            ))}
          </div>
        </fieldset>

        <FormActions
          error={submitError}
          isBusy={isSubmitting}
          label="Save access"
          busyLabel="Saving..."
          onCancel={onClose}
        />
      </form>
    </Modal>
  );
}

export default MemberAccessModal;
