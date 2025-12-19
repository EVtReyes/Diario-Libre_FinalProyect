import { Client } from "./Client";

export const GetNews = async (
  page: number,
  pagesize: number,

  categoria?: number,
  q?: string
) => {
  const response = await Client.get<newsResponse>("api/notice", {
    params: { page, pagesize, q, categoria },
  });
  return response.data;
};

export const GetNewsbyreporteroid = async (
  id: number,
  page: number,
  pagesize: number,
  q?: string
) => {
  const response = await Client.get<newsResponse>(
    "api/notice/by-reporter/" + id,
    {
      params: { page, pagesize, q },
    }
  );
  return response.data;
};

export const GetnewsById = async (id: number) => {
  const response = await Client.get<news>("api/notice/" + id);
  return response.data;
};

export const CreateNews = async (notice: news) => {
  return Client.post("/api/notice", notice);
};

export const EditNews = async (id: number, notice: news) => {
  const response = await Client.patch(`/api/notice/${id}`, notice);
  return response.data;
};

export const DeleteNews = async (id: number) => {
  const response = await Client.delete(`api/notice/${id}`);
  return response.data;
};

export interface newsResponse {
  page: number;
  pagesize: number;
  total: number;
  pages: number;
  data: news[];
}

export interface news {
  noticiaId: number;
  titulo: string;
  resumen: string;
  contenido: string;
  imagen: string;
  fechaPublicacion: string;
  estatusId: number;
  reporteroId?: number;
  paisId: number;
  categoriaId: number;
  categoria: Categoria;
  estatus: Estatus;
  pais: Pais;
  reportero: Reportero;
}

export interface Categoria {
  categoriaId: number;
  nombreCategoria: string;
}

export interface Estatus {
  estatusId: number;
  nombre: string;
}

export interface Pais {
  paisId: number;
  nombrePais: string;
}

export interface Reportero {
  reporteroId: number;
  nombre: string;
}
