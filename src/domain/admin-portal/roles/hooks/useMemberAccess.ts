import { useState } from 'react';
import { getErrorMessage } from '../../employees/service/employeeService';
import { updateMemberAccess } from '../service/roleService';
import type { Member } from '../types/role';

interface UseMemberAccessOptions {
  member: Member;
  onSaved: (message: string) => void;
}

export function useMemberAccess({ member, onSaved }: UseMemberAccessOptions) {
  const [isAdmin, setIsAdmin] = useState(member.accessLevel !== 'employee');
  const [roleIds, setRoleIds] = useState(member.roles.map((role) => role.id));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const toggleRole = (id: number) =>
    setRoleIds((current) =>
      current.includes(id) ? current.filter((roleId) => roleId !== id) : [...current, id]
    );

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (member.userId === null) return;

    setIsSubmitting(true);
    setSubmitError('');

    try {
      await updateMemberAccess(member.userId, { isAdmin, roleIds });
      onSaved(`Access for ${member.name} was updated.`);
    } catch (error) {
      setSubmitError(getErrorMessage(error, 'Unable to update access. Please try again.'));
      setIsSubmitting(false);
    }
  };

  return { isAdmin, setIsAdmin, roleIds, toggleRole, isSubmitting, submitError, handleSubmit };
}
