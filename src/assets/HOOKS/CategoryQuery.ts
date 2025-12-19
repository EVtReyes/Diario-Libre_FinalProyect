import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  GetCategories,
  GetCategoriesbuId,
  CreateCategory,
  EditCategory,
  DeleteCategories,
  type category,
  type categoryresponse,
} from "../API/Category";

export const GetCategoriesQuery = (page: number, pagesize: number) => {
  return useQuery<categoryresponse>({
    queryKey: ["categories", page, pagesize],
    queryFn: async () => {
      return await GetCategories(page, pagesize);
    },
    placeholderData: (prev) => prev,
  });
};

export const GetCategoryByIdQuery = (id: number) => {
  return useQuery<category>({
    queryKey: ["category-by-id", id],
    queryFn: async () => {
      return await GetCategoriesbuId(id);
    },
    enabled: !!id,
    staleTime: 0,
  });
};

export const CreateCategoryQuery = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationKey: ["create-category"],
    mutationFn: async (categoria: category) => {
      return await CreateCategory(categoria);
    },
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ["categories"],
        exact: false,
      });
    },
  });
};

export const UpdateCategoryQuery = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationKey: ["update-category"],
    mutationFn: async ({
      id,
      categoria,
    }: {
      id: number;
      categoria: category;
    }) => {
      return await EditCategory(id, categoria);
    },
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ["categories"],
        exact: false,
      });
    },
  });
};

export const DeleteCategoryQuery = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationKey: ["delete-category"],
    mutationFn: async (id: number) => {
      return await DeleteCategories(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ["categories"],
        exact: false,
      });
    },
  });
};
