import type { Permission, Role } from '../types/role';
import { groupByArea } from '../utils/permissionAreas';
import RoleCard from './RoleCard';

interface RoleListProps {
  roles: Role[];
  allPermissions: Permission[];
  onEdit: (role: Role) => void;
  onDelete: (role: Role) => void;
}

function RoleList({ roles, allPermissions, onEdit, onDelete }: RoleListProps) {
  if (roles.length === 0) {
    return (
      <p className="panel px-5 py-16 text-center text-sm text-muted">
        No roles yet. Add one to share part of the admin portal with someone.
      </p>
    );
  }

  const areas = groupByArea(allPermissions);

  return (
    <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
      {roles.map((role) => (
        <RoleCard
          key={role.id}
          role={role}
          areas={areas}
          onEdit={() => onEdit(role)}
          onDelete={() => onDelete(role)}
        />
      ))}
    </ul>
  );
}

export default RoleList;
