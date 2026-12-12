export type UserRole = "PASSENGER" | "SACCO_ADMIN" | "SYSTEM_ADMIN";

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  phone?: string | null;
  role: UserRole;
  saccoId?: string | null;
}