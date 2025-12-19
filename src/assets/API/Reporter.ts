import { Client } from "./Client";

export const GetReporteros = async (
  page: number,
  pagesize: number,
  q?: string
) => {
  const response = await Client.get<reporterresponse>("api/reportero", {
    params: { page, pagesize, q },
  });
  return response.data;
};

export const GetReporteroById = async (id: number) => {
  const response = await Client.get<reporter>("api/reportero/" + id);
  return response.data;
};

export const CreateReportero = async (reportero: reporter) => {
  return Client.post("/api/reportero", reportero);
};

export const EditReportero = async (id: number, reportero: reporter) => {
  const response = await Client.patch(`/api/reportero/${id}`, reportero);
  return response.data;
};

export const DeleteReportero = async (id: number) => {
  const response = await Client.delete(`api/reportero/${id}`);
  return response.data;
};

export interface reporterresponse {
  page: number;
  pagesize: number;
  total: number;
  pages: number;
  data: reporter[];
}

export interface reporter {
  reporteroId?: number;
  nombre: string;
  fotoPersonal: string;
  biografia: string;
  email: string;
  estadoId?: number;

  estado?: Estado;
  userId: string;
}

export interface Estado {
  estadoId: number;
  nombre: string;
  descripcion: string;
}
