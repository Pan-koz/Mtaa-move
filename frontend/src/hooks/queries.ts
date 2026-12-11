import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  complaintsApi,
  fareReportsApi,
  routesApi,
  saccosApi,
} from "../lib/services";
import type {
  Complaint,
  CreateComplaintInput,
  CreateFareReportInput,
  FareReport,
} from "../types/api";

export const useRoutes = () =>
  useQuery({ queryKey: ["routes"], queryFn: routesApi.list });

export const useRoute = (id?: string) =>
  useQuery({
    queryKey: ["routes", id],
    queryFn: () => routesApi.get(id!),
    enabled: !!id,
  });

export const useSaccos = () =>
  useQuery({ queryKey: ["saccos"], queryFn: saccosApi.list });

export const useFareReports = (params: { routeId?: string } = {}) =>
  useQuery({
    queryKey: ["fare-reports", params],
    queryFn: () => fareReportsApi.list(params),
  });

export const useMyFareReports = () =>
  useQuery({
    queryKey: ["fare-reports", "mine"],
    queryFn: fareReportsApi.mine,
  });

export function useCreateFareReport() {
  const qc = useQueryClient();
  return useMutation<FareReport, Error, CreateFareReportInput>({
    mutationFn: fareReportsApi.create,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["fare-reports"] }),
  });
}

export const useMyComplaints = () =>
  useQuery({ queryKey: ["complaints", "mine"], queryFn: complaintsApi.mine });

export function useCreateComplaint() {
  const qc = useQueryClient();
  return useMutation<Complaint, Error, CreateComplaintInput>({
    mutationFn: complaintsApi.create,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["complaints"] }),
  });
}
