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

export const useFareReports = (params: { routeId?: string } = {}) =>
  useQuery({ queryKey: ["fare-reports", params], queryFn: () => fareReportsApi.list(params) });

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