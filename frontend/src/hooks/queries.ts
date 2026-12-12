import type {
  CreateRouteInput,
  CreateSaccoInput,
  CreateStageInput,
  CreateUserInput,
  Route,
  Sacco,
  Stage,
  UpdateRouteInput,
  UpdateSaccoInput,
} from "../types/api";
import type { AuthUser } from "../types/auth";
import { routesApi as adminRoutesApi, saccosApi as adminSaccosApi, usersApi } from "../lib/services";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { complaintsApi, driversApi, fareReportsApi, routesApi, saccosApi, vehiclesApi } from "../lib/services";
import type {
  Complaint,
  ComplaintStatus,
  CreateComplaintInput,
  CreateDriverInput,
  CreateFareReportInput,
  CreateVehicleInput,
  Driver,
  FareReport,
  UpdateDriverInput,
  UpdateVehicleInput,
  Vehicle,
} from "../types/api";

export const useRoutes = () => useQuery({ queryKey: ["routes"], queryFn: routesApi.list });

export const useRoute = (id?: string) =>
  useQuery({ queryKey: ["routes", id], queryFn: () => routesApi.get(id!), enabled: !!id });

export const useSaccos = () => useQuery({ queryKey: ["saccos"], queryFn: saccosApi.list });

// Full SACCO listing for system administrators
export const useAdminSaccos = () =>
  useQuery({
    queryKey: ["saccos", "admin"],
    queryFn: saccosApi.listAdmin,
  });

// General fare reports
export const useFareReports = () =>
  useQuery({
    queryKey: ["fare-reports"],
    queryFn: fareReportsApi.list,
  });

// Fare reports for a specific route and stage pair
export const useRouteFareReports = (
  routeId?: string,
  originStageId?: string,
  destinationStageId?: string
) =>
  useQuery({
    queryKey: [
      "fare-reports",
      "route",
      routeId,
      originStageId,
      destinationStageId,
    ],
    queryFn: () =>
      fareReportsApi.route(
        routeId!,
        originStageId!,
        destinationStageId!
      ),
    enabled: !!routeId && !!originStageId && !!destinationStageId,
  });

export const useMyFareReports = () => useQuery({ queryKey: ["fare-reports", "mine"], queryFn: fareReportsApi.mine });

export function useCreateFareReport() {
  const qc = useQueryClient();
  return useMutation<FareReport, Error, CreateFareReportInput>({
    mutationFn: fareReportsApi.create,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["fare-reports"] }),
  });
}

export const useMyComplaints = () => useQuery({ queryKey: ["complaints", "mine"], queryFn: complaintsApi.mine });

export function useCreateComplaint() {
  const qc = useQueryClient();
  return useMutation<Complaint, Error, CreateComplaintInput>({
    mutationFn: complaintsApi.create,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["complaints"] }),
  });
}

// ---- SACCO admin ----
export const useVehicles = (saccoId: string) =>
  useQuery({ queryKey: ["vehicles", saccoId], queryFn: () => vehiclesApi.list(saccoId), enabled: !!saccoId });

export function useCreateVehicle() {
  const qc = useQueryClient();
  return useMutation<Vehicle, Error, CreateVehicleInput>({
    mutationFn: vehiclesApi.create,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["vehicles"] }),
  });
}

export function useUpdateVehicle() {
  const qc = useQueryClient();
  return useMutation<Vehicle, Error, { id: string; input: UpdateVehicleInput }>({
    mutationFn: ({ id, input }) => vehiclesApi.update(id, input),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["vehicles"] }),
  });
}

export const useDrivers = (saccoId: string) =>
  useQuery({ queryKey: ["drivers", saccoId], queryFn: () => driversApi.list(saccoId), enabled: !!saccoId });

export function useCreateDriver() {
  const qc = useQueryClient();
  return useMutation<Driver, Error, CreateDriverInput>({
    mutationFn: driversApi.create,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["drivers"] }),
  });
}

export function useUpdateDriver() {
  const qc = useQueryClient();
  return useMutation<Driver, Error, { id: string; input: UpdateDriverInput }>({
    mutationFn: ({ id, input }) => driversApi.update(id, input),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["drivers"] }),
  });
}

export const useSaccoComplaints = () => useQuery({ queryKey: ["complaints", "list"], queryFn: complaintsApi.list });

export function useUpdateComplaintStatus() {
  const qc = useQueryClient();
  return useMutation<Complaint, Error, { id: string; status: ComplaintStatus }>({
    mutationFn: ({ id, status }) => complaintsApi.updateStatus(id, status),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["complaints"] }),
  });
}

// ---- System admin ----
export function useCreateSacco() {
  const qc = useQueryClient();
  return useMutation<Sacco, Error, CreateSaccoInput>({
    mutationFn: adminSaccosApi.create,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["saccos"] }),
  });
}

export function useUpdateSacco() {
  const qc = useQueryClient();
  return useMutation<Sacco, Error, { id: string; input: UpdateSaccoInput }>({
    mutationFn: ({ id, input }) => adminSaccosApi.update(id, input),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["saccos"] }),
  });
}

export function useCreateRoute() {
  const qc = useQueryClient();
  return useMutation<Route, Error, CreateRouteInput>({
    mutationFn: adminRoutesApi.create,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["routes"] }),
  });
}

export function useUpdateRoute() {
  const qc = useQueryClient();
  return useMutation<Route, Error, { id: string; input: UpdateRouteInput }>({
    mutationFn: ({ id, input }) => adminRoutesApi.update(id, input),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["routes"] }),
  });
}

export function useAddStage() {
  const qc = useQueryClient();
  return useMutation<Stage, Error, { routeId: string; input: CreateStageInput }>({
    mutationFn: ({ routeId, input }) => adminRoutesApi.addStage(routeId, input),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["routes"] }),
  });
}

export const useCreateUser = () =>
  useMutation<AuthUser, Error, CreateUserInput>({ mutationFn: usersApi.create });