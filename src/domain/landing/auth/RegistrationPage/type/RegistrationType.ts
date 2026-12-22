import type { UserRole } from '@/config/globalTypes/KithrType';

export const employeeRanges = [
  { value: "1-10", label: "1-10 employees" },
  { value: "11-50", label: "11-50 employees" },
  { value: "51-200", label: "51-200 employees" },
  { value: "201-500", label: "201-500 employees" },
  { value: "501+", label: "501+ employees" },
] as const;

export type EmployeeRange = (typeof employeeRanges)[number]["value"];

export function isEmployeeRange(value: string): value is EmployeeRange {
  return employeeRanges.some((range) => range.value === value);
}

export interface OrganizationInput {
  name: string;
  industry: string;
  employeeRange: EmployeeRange;
  country: string;
  organizationEmail: string;
}

export interface UserInput {
  name: string;
  email: string;
  password: string;
}

export interface CreateUserWithOrgPayload {
  organization: OrganizationInput;
  user: UserInput;
}

export interface CreatedUserWithOrgResponse {
  message: string;
  token: string;
  user: {
    id: number;
    name: string;
    email: string;
    role: Extract<UserRole, "organization_admin">;
    organization_id: number;
  };
  organization: {
    id: number;
    name: string;
    industry: string;
  };
}