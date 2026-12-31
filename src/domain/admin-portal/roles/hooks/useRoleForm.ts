import { useState } from 'react';
import { getErrorMessage } from '../../employees/service/employeeService';
import { saveRole } from '../service/roleService';
import type { Permission, Role } from '../types/role';

interface UseRoleFormOptions {
  /* Leave out to add a new role. */
  role?: Role;
  allPermissions: Permission[];
  onSaved: (message: string) => void;
}

export function useRoleForm({ role, allPermissions, onSaved }: UseRoleFormOptions) {
  const [name, setName] = useState(role?.name ?? '');
  const [description, setDescription] = useState(role?.description ?? '');
  const [permissions, setPermissions] = useState<string[]>(role?.permissions ?? []);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const togglePermission = ({ name: toggled, requires }: Permission) => {
    setPermissions((current) => {
      if (!current.includes(toggled)) {
        return [...new Set([...current, toggled, ...(requires ? [requires] : [])])];
      }

      // Anything that can't work without it goes too
      const dependents = allPermissions
        .filter((permission) => permission.requires === toggled)
        .map((permission) => permission.name);
      return current.filter((item) => item !== toggled && !dependents.includes(item));
    });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    try {
      await saveRole({ name: name.trim(), description: description.trim(), permissions }, role?.id);
      onSaved(`${name.trim()} was ${role ? 'updated' : 'added'}.`);
    } catch (error) {
      setSubmitError(getErrorMessage(error, 'Unable to save this role. Please try again.'));
      setIsSubmitting(false);
    }
  };

  return {
    name,
    setName,
    description,
    setDescription,
    permissions,
    togglePermission,
    isSubmitting,
    submitError,
    handleSubmit,
  };
}
