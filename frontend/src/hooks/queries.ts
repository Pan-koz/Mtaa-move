import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fareReportsApi, routesApi } from "../lib/services";
import type { CreateFareReportInput, FareReport } from "../types/api";

export const useRoutes = () => useQuery({ queryKey: ["routes"], queryFn: routesApi.list });

export const useRoute = (id?: string) =>
  useQuery({ queryKey: ["routes", id], queryFn: () => routesApi.get(id!), enabled: !!id });

export const useFareReports = (params: { routeId?: string } = {}) =>
  useQuery({ queryKey: ["fare-reports", params], queryFn: () => fareReportsApi.list(params) });

export function useCreateFareReport() {
  const qc = useQueryClient();
  return useMutation<FareReport, Error, CreateFareReportInput>({
    mutationFn: fareReportsApi.create,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["fare-reports"] }),
  });
}