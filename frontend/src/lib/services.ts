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
  create: (input: CreateRouteInput) => api<Route>("/routes", { method: "POST", body: input }),
  update: (id: string, input: UpdateRouteInput) => api<Route>(`/routes/${id}`, { method: "PATCH", body: input }),
  addStage: (routeId: string, input: CreateStageInput) => api<Stage>(`/routes/${routeId}/stages`, { method: "POST", body: input }),
};

export const saccosApi = {
  list: () => api<Sacco[]>("/saccos"),
  create: (input: CreateSaccoInput) => api<Sacco>("/saccos", { method: "POST", body: input }),
  update: (id: string, input: UpdateSaccoInput) => api<Sacco>(`/saccos/${id}`, { method: "PATCH", body: input }),
};

/** Assumed: system admins can create users with a role and saccoId. */
export const usersApi = {
  create: (input: CreateUserInput) => api<AuthUser>("/users", { method: "POST", body: input }),
};

export const fareReportsApi = {
  list: (params: { routeId?: string } = {}) => {
    const qs = params.routeId ? `?routeId=${encodeURIComponent(params.routeId)}` : "";
    return api<FareReport[]>(`/fare-reports${qs}`);
  },
  mine: () => api<FareReport[]>("/fare-reports/mine"),
  create: (input: CreateFareReportInput) => api<FareReport>("/fare-reports", { method: "POST", body: input }),
};

export const complaintsApi = {
  mine: () => api<Complaint[]>("/complaints/mine"),
  /** For SACCO admins / system admins. The backend should scope this by role. */
  list: () => api<Complaint[]>("/complaints"),
  updateStatus: (id: string, status: ComplaintStatus) => api<Complaint>(`/complaints/${id}`, { method: "PATCH", body: { status } }),
  create: (input: CreateComplaintInput) => api<Complaint>("/complaints", { method: "POST", body: input }),
};

export const vehiclesApi = {
  list: (saccoId: string) => api<Vehicle[]>(`/vehicles?saccoId=${encodeURIComponent(saccoId)}`),
  create: (input: CreateVehicleInput) => api<Vehicle>("/vehicles", { method: "POST", body: input }),
  update: (id: string, input: UpdateVehicleInput) => api<Vehicle>(`/vehicles/${id}`, { method: "PATCH", body: input }),
};

export const driversApi = {
  list: (saccoId: string) => api<Driver[]>(`/drivers?saccoId=${encodeURIComponent(saccoId)}`),
  create: (input: CreateDriverInput) => api<Driver>("/drivers", { method: "POST", body: input }),
  update: (id: string, input: UpdateDriverInput) => api<Driver>(`/drivers/${id}`, { method: "PATCH", body: input }),
};