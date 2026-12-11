export interface Stage {
  id: string;
  name: string;
  sequence: number;
  description?: string | null;
  routeId: string;
}

export interface Route {
  id: string;
  name: string;
  code?: string | null;
  description?: string | null;
  stages?: Stage[];
}

export interface Sacco {
  id: string;
  name: string;
  registrationNumber?: string | null;
  phone?: string | null;
  email?: string | null;
  address?: string | null;
}

export interface FareReport {
  id: string;
  amount: string; // Prisma Decimal serialises as a string
  currency: string;
  routeId: string;
  originStageId: string;
  destinationStageId: string;
  reportedAt: string;
  route?: Route;
  originStage?: Stage;
  destinationStage?: Stage;
}

export interface CreateFareReportInput {
  routeId: string;
  originStageId: string;
  destinationStageId: string;
  amount: number;
  currency?: string;
}

export type ComplaintType = "OVERCHARGING" | "MISCONDUCT" | "SAFETY" | "OTHER";
export type ComplaintStatus = "PENDING" | "UNDER_REVIEW" | "RESOLVED" | "REJECTED";

export interface Complaint {
  id: string;
  type: ComplaintType;
  description: string;
  status: ComplaintStatus;
  createdAt: string;
  saccoId?: string | null;
  routeId?: string | null;
  vehicleId?: string | null;
  sacco?: Sacco | null;
  route?: Route | null;
  vehicle?: { id: string; plateNumber: string } | null;
}

export interface CreateComplaintInput {
  type: ComplaintType;
  description: string;
  saccoId?: string;
  routeId?: string;
  vehicleId?: string;
}