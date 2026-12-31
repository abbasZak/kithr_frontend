export interface Permission {
  name: string;
  description: string;
  /* Another permission this one can't work without. */
  requires: string | null;
}

export interface Role {
  id: number;
  name: string;
  description: string | null;
  memberCount: number;
  permissions: string[];
}

export interface RoleInput {
  name: string;
  description: string;
  permissions: string[];
}

export interface Member {
  /* Null until they accept their invitation, because they have no login yet. */
  userId: number | null;
  employeeId: number | null;
  name: string;
  email: string;
  accessLevel: 'organization_admin' | 'admin' | 'hr' | 'employee' | null;
  departmentName: string | null;
  roles: { id: number; name: string }[];
}

export interface MemberPageResult {
  data: Member[];
  pagination: { total: number; totalPages: number; currentPage: number };
}
