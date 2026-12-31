import api from '@/services/api.ts';
import type { MemberPageResult, Permission, Role, RoleInput } from '../types/role';

export const getRoles = async (): Promise<Role[]> => {
  const response = await api.get<{ roles: Role[] }>('/roles');
  return response.data.roles;
};

export const getPermissions = async (): Promise<Permission[]> => {
  const response = await api.get<{ permissions: Permission[] }>('/roles/permissions');
  return response.data.permissions;
};

export const saveRole = async (input: RoleInput, id?: number) => {
  if (id === undefined) await api.post('/roles', input);
  else await api.patch(`/roles/${id}`, input);
};

export const deleteRole = async (id: number) => {
  await api.delete(`/roles/${id}`);
};

export const getMembers = async (search: string, page: number): Promise<MemberPageResult> => {
  const response = await api.get<MemberPageResult>('/roles/members', { params: { search, page } });
  return response.data;
};

export const updateMemberAccess = async (
  userId: number,
  access: { isAdmin: boolean; roleIds: number[] }
) => {
  await api.put(`/roles/members/${userId}`, access);
};
