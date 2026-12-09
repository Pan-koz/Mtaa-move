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