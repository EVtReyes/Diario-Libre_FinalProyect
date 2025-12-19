import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  GetPaises,
  GetPaisById,
  CreatePais,
  EditPais,
  DeletePais,
  type pais,
  type paisresponse,
} from "../API/Country";

export const GetPaisesQuery = (page: number, pagesize: number, q?: string) => {
  return useQuery<paisresponse>({
    queryKey: ["paises", page, pagesize, q],
    queryFn: async () => {
      return await GetPaises(page, pagesize, q);
    },
    placeholderData: (prev) => prev,
  });
};

export const GetPaisByIdQuery = (id: number) => {
  return useQuery<pais>({
    queryKey: ["pais-by-id", id],
    queryFn: async () => {
      return await GetPaisById(id);
    },
    enabled: !!id,
    staleTime: 0,
  });
};

export const CreatePaisQuery = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationKey: ["create-pais"],
    mutationFn: async (pais: pais) => {
      return await CreatePais(pais);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["paises"] });
    },
  });
};

export const UpdatePaisQuery = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationKey: ["update-pais"],
    mutationFn: async ({ id, pais }: { id: number; pais: pais }) => {
      return await EditPais(id, pais);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["paises"] });
    },
  });
};

export const DeletePaisQuery = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationKey: ["delete-pais"],
    mutationFn: async (id: number) => {
      return await DeletePais(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["paises"] });
    },
  });
};
