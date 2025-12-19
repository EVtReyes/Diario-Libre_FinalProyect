import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  GetReporteros,
  GetReporteroById,
  CreateReportero,
  EditReportero,
  DeleteReportero,
  type reporter,
  type reporterresponse,
} from "../API/Reporter";

export const GetReporterosQuery = (
  page: number,
  pagesize: number,
  q?: string
) => {
  return useQuery<reporterresponse>({
    queryKey: ["reporteros", page, pagesize, q],
    queryFn: async () => {
      return await GetReporteros(page, pagesize, q);
    },
    placeholderData: (prev) => prev,
  });
};

export const GetReporteroByIdQuery = (id: number) => {
  return useQuery<reporter>({
    queryKey: ["reportero-by-id", id],
    queryFn: async () => {
      return await GetReporteroById(id);
    },
    enabled: !!id,
    staleTime: 0,
  });
};

export const CreateReporteroQuery = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationKey: ["create-reportero"],
    mutationFn: async (reportero: reporter) => {
      return await CreateReportero(reportero);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["reporteros"] });
    },
  });
};

export const UpdateReporteroQuery = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationKey: ["update-reportero"],
    mutationFn: async ({
      id,
      reportero,
    }: {
      id: number;
      reportero: reporter;
    }) => {
      return await EditReportero(id, reportero);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["reporteros"] });
    },
  });
};

export const DeleteReporteroQuery = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationKey: ["delete-reportero"],
    mutationFn: async (id: number) => {
      return await DeleteReportero(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["reporteros"] });
    },
  });
};
