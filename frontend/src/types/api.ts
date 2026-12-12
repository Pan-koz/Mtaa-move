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
  /** Present if the API includes the SaccoRoute join rows */
  routes?: { route: Route }[];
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

export type VehicleStatus = "ACTIVE" | "INACTIVE" | "UNDER_MAINTENANCE";

export interface Vehicle {
  id: string;
  plateNumber: string;
  capacity: number;
  status: VehicleStatus;
  saccoId: string;
  routeId?: string | null;
  route?: Route | null;
  driver?: { id: string; fullName: string } | null;
}

export interface Driver {
  id: string;
  fullName: string;
  phone?: string | null;
  licenseNumber: string;
  saccoId: string;
  vehicleId?: string | null;
  vehicle?: { id: string; plateNumber: string } | null;
}

export interface CreateVehicleInput {
  plateNumber: string;
  capacity: number;
  status?: VehicleStatus;
  saccoId: string;
  routeId?: string;
}
export type UpdateVehicleInput = Partial<Omit<CreateVehicleInput, "saccoId">>;

export interface CreateDriverInput {
  fullName: string;
  phone?: string;
  licenseNumber: string;
  saccoId: string;
  vehicleId?: string;
}
export type UpdateDriverInput = Partial<Omit<CreateDriverInput, "saccoId">>;

export interface CreateSaccoInput {
  name: string;
  registrationNumber?: string;
  phone?: string;
  email?: string;
  address?: string;
}
export type UpdateSaccoInput = Partial<CreateSaccoInput>;

export interface CreateRouteInput {
  name: string;
  code?: string;
  description?: string;
}
export type UpdateRouteInput = Partial<CreateRouteInput>;

export interface CreateStageInput {
  name: string;
  sequence: number;
  description?: string;
}

export interface CreateUserInput {
  fullName: string;
  email: string;
  phone?: string;
  password: string;
  role: "PASSENGER" | "SACCO_ADMIN" | "SYSTEM_ADMIN";
  saccoId?: string;
}
