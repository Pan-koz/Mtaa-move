import { api } from "./api";
import type {
  Complaint,
  CreateComplaintInput,
  CreateFareReportInput,
  FareReport,
  Route,
  Sacco,
} from "../types/api";

/**
 * ASSUMED endpoints (REST conventions). If your controllers differ,
 * this is the only file to change.
 */
export const routesApi = {
  list: () => api<Route[]>("/routes"),
  get: (id: string) => api<Route>(`/routes/${id}`),
};

export const saccosApi = {
  list: () => api<Sacco[]>("/saccos"),
};

export const fareReportsApi = {
  list: (params: { routeId?: string } = {}) => {
    const qs = params.routeId
      ? `?routeId=${encodeURIComponent(params.routeId)}`
      : "";
    return api<FareReport[]>(`/fare-reports${qs}`);
  },
  mine: () => api<FareReport[]>("/fare-reports/mine"),
  create: (input: CreateFareReportInput) =>
    api<FareReport>("/fare-reports", { method: "POST", body: input }),
};

export const complaintsApi = {
  mine: () => api<Complaint[]>("/complaints/mine"),
  create: (input: CreateComplaintInput) =>
    api<Complaint>("/complaints", { method: "POST", body: input }),
};
