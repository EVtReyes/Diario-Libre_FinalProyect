import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  GetNews,
  GetNewsbyreporteroid,
  GetnewsById,
  CreateNews,
  EditNews,
  DeleteNews,
  type news,
  type newsResponse,
} from "../API/News";

export const GetNewsQuery = (
  page: number,
  pagesize: number,
  q?: string,
  categoria?: number
) => {
  return useQuery<newsResponse>({
    queryKey: ["news", page, pagesize, q, categoria],
    queryFn: async () => {
      return await GetNews(page, pagesize, categoria, q);
    },
    placeholderData: (prev) => prev,
  });
};

export const GetNewsByReporterQuery = (
  reporteroId: number,
  page: number,
  pagesize: number,
  q?: string
) => {
  return useQuery<newsResponse>({
    queryKey: ["news-by-reporter", reporteroId, page, pagesize, q],
    queryFn: async () => {
      return await GetNewsbyreporteroid(reporteroId, page, pagesize, q);
    },
    enabled: !!reporteroId,
    placeholderData: (prev) => prev,
  });
};

export const GetNewsByIdQuery = (id: number) => {
  return useQuery<news>({
    queryKey: ["news-by-id", id],
    queryFn: async () => {
      return await GetnewsById(id);
    },
    enabled: !!id,
    staleTime: 0,
  });
};

export const CreateNewsQuery = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationKey: ["create-news"],
    mutationFn: async (notice: news) => {
      return await CreateNews(notice);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["news"] });
      qc.invalidateQueries({ queryKey: ["news-by-reporter"] });
    },
  });
};

export const UpdateNewsQuery = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationKey: ["update-news"],
    mutationFn: async ({ id, notice }: { id: number; notice: news }) => {
      return await EditNews(id, notice);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["news"] });
      qc.invalidateQueries({ queryKey: ["news-by-reporter"] });
    },
  });
};

export const DeleteNewsQuery = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationKey: ["delete-news"],
    mutationFn: async (id: number) => {
      return await DeleteNews(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["news"] });
      qc.invalidateQueries({ queryKey: ["news-by-reporter"] });
    },
  });
};
