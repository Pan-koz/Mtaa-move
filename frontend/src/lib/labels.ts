import type { ComplaintStatus, ComplaintType } from "../types/api";

export const COMPLAINT_TYPES: { value: ComplaintType; label: string }[] = [
  { value: "OVERCHARGING", label: "Overcharging" },
  { value: "MISCONDUCT", label: "Misconduct" },
  { value: "SAFETY", label: "Safety concern" },
  { value: "OTHER", label: "Other" },
];

export const complaintTypeLabel = (t: ComplaintType) => COMPLAINT_TYPES.find((c) => c.value === t)?.label ?? t;

export const STATUS_LABEL: Record<ComplaintStatus, string> = {
  PENDING: "Pending",
  UNDER_REVIEW: "Under review",
  RESOLVED: "Resolved",
  REJECTED: "Rejected",
};

import type { VehicleStatus } from "../types/api";

export const VEHICLE_STATUSES: { value: VehicleStatus; label: string }[] = [
  { value: "ACTIVE", label: "Active" },
  { value: "INACTIVE", label: "Inactive" },
  { value: "UNDER_MAINTENANCE", label: "Under maintenance" },
];