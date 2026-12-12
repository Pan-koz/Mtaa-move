import type { UserRole } from "../types/auth";

/** Where each role lands after logging in. */
export function homeFor(role: UserRole): string {
  switch (role) {
    case "SACCO_ADMIN":
      return "/sacco";
    case "SYSTEM_ADMIN":
      return "/admin";
    default:
      return "/passenger";
  }
}