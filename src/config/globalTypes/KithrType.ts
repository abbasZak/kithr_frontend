export type UserRole = "organization_admin" | "admin" | "hr" | "employee";

export interface User {
  id?: number;
  name: string;
  email?: string;
  role: UserRole;
  organization_id?: number;
  /* Names of the roles the organization admin gave them, and what those allow. */
  roles?: string[];
  permissions?: string[];
}

export interface OnboardingOrganization {
  name: string;
  industry: string;
  employeeRange: string;
  country: string;
  organizationEmail: string;
}

export interface OnboardingUser {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface Department {
  id: number;
  name: string;
  description: string;
  manager: string;
  manager_id: number | null;
  employees: number;
  status: "Active" | "Inactive";
}

