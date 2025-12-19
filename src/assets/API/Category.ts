import { Client } from "./Client";

export const GetCategories = async (page: number, pagesize: number) => {
  const response = await Client.get<categoryresponse>("api/categoria", {
    params: {
      page,
      pagesize,
    },
  });

  return response.data;
};

export const DeleteCategories = async (id: number) => {
  const response = await Client.delete(`api/categoria/${id}`);

  return response.data;
};

export const CreateCategory = async (categoria: category) => {
  return Client.post("/api/categoria", categoria);
};

export const EditCategory = async (id: number, categoria: category) => {
  const response = await Client.patch(`api/categoria/${id}`, categoria);

  return response.data;
};

export const GetCategoriesbuId = async (id: number) => {
  const response = await Client.get<category>(`api/categoria/${id}`);
  return response.data;
};

export interface categoryresponse {
  page: number;
  pagesize: number;
  total: number;
  pages: number;
  data: category[];
}

export interface category {
  categoriaId: number;
  nombreCategoria: string;
  descripcion: string;
  estadoId: number;
  estado: Estado;
}

export interface Estado {
  estadoId: number;
  nombre: string;
  descripcion: string;
}
