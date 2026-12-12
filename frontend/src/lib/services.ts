import type {
  CreateRouteInput,
  CreateSaccoInput,
  CreateStageInput,
  CreateUserInput,
  Stage,
  UpdateRouteInput,
  UpdateSaccoInput,
} from "../types/api";
import type { AuthUser } from "../types/auth";
import { api } from "./api";
import type {
  Complaint,
  ComplaintStatus,
  CreateComplaintInput,
  CreateDriverInput,
  CreateFareReportInput,
  CreateVehicleInput,
  Driver,
  FareReport,
  Route,
  Sacco,
  UpdateDriverInput,
  UpdateVehicleInput,
  Vehicle,
} from "../types/api";

/**
 * ASSUMED endpoints (REST conventions). If your controllers differ,
 * this is the only file to change.
 */
export const routesApi = {
  list: () => api<Route[]>("/routes"),
  get: (id: string) => api<Route>(`/routes/${id}`),
  create: (input: CreateRouteInput) =>
    api<Route>("/routes", { method: "POST", body: input }),
  update: (id: string, input: UpdateRouteInput) =>
    api<Route>(`/routes/${id}`, { method: "PATCH", body: input }),
  addStage: (routeId: string, input: CreateStageInput) =>
    api<Stage>(`/routes/${routeId}/stages`, { method: "POST", body: input }),
};

export const saccosApi = {
  // Public SACCO directory
  list: () => api<Sacco[]>("/saccos/directory"),

  // Full SACCO listing for system administrators
  listAdmin: () => api<Sacco[]>("/saccos"),

  create: (input: CreateSaccoInput) =>
    api<Sacco>("/saccos", { method: "POST", body: input }),

  update: (id: string, input: UpdateSaccoInput) =>
    api<Sacco>(`/saccos/${id}`, { method: "PATCH", body: input }),
};

export const usersApi = {
  create: (input: CreateUserInput) =>
    api<AuthUser>("/users", { method: "POST", body: input }),
};

export const fareReportsApi = {
  // Fetch all fare reports (landing page and admin dashboards)
  list: () => api<FareReport[]>("/fare-reports"),

  // Fetch fare reports for a specific route and stage pair
  route: (
    routeId: string,
    originStageId: string,
    destinationStageId: string,
  ) => {
    const params = new URLSearchParams({
      originStageId,
      destinationStageId,
    });

    return api<FareReport[]>(
      `/fare-reports/route/${encodeURIComponent(routeId)}?${params.toString()}`,
    );
  },

  // Fetch reports submitted by the authenticated passenger
  mine: () => api<FareReport[]>("/fare-reports/my-reports"),

  // Submit a fare report
  create: (input: CreateFareReportInput) =>
    api<FareReport>("/fare-reports", {
      method: "POST",
      body: input,
    }),
};

export const complaintsApi = {
  mine: () => api<Complaint[]>("/complaints/my-complaints"),

  /** For SACCO admins / system admins. The backend should scope this by role. */
  list: () => api<Complaint[]>("/complaints"),

  updateStatus: (id: string, status: ComplaintStatus) =>
    api<Complaint>(`/complaints/${id}/status`, {
      method: "PATCH",
      body: { status },
    }),

  create: (input: CreateComplaintInput) =>
    api<Complaint>("/complaints", { method: "POST", body: input }),
};

export const vehiclesApi = {
  list: (saccoId: string) =>
    api<Vehicle[]>(`/vehicles?saccoId=${encodeURIComponent(saccoId)}`),
  create: (input: CreateVehicleInput) =>
    api<Vehicle>("/vehicles", { method: "POST", body: input }),
  update: (id: string, input: UpdateVehicleInput) =>
    api<Vehicle>(`/vehicles/${id}`, { method: "PATCH", body: input }),
};

export const driversApi = {
  list: (saccoId: string) =>
    api<Driver[]>(`/drivers?saccoId=${encodeURIComponent(saccoId)}`),
  create: (input: CreateDriverInput) =>
    api<Driver>("/drivers", { method: "POST", body: input }),
  update: (id: string, input: UpdateDriverInput) =>
    api<Driver>(`/drivers/${id}`, { method: "PATCH", body: input }),
};
