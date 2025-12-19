import { Client } from "./Client";

export const GetPaises = async (page: number, pagesize: number, q?: string) => {
  const response = await Client.get<paisresponse>("api/pais", {
    params: {
      page,
      pagesize,
      q,
    },
  });

  return response.data;
};

export const DeletePais = async (id: number) => {
  const response = await Client.delete(`api/pais/${id}`);
  return response.data;
};

export const CreatePais = async (pais: pais) => {
  return Client.post("/api/pais", pais);
};

export const EditPais = async (id: number, pais: pais) => {
  const response = await Client.patch(`api/pais/${id}`, pais);
  return response.data;
};

export const GetPaisById = async (id: number) => {
  const response = await Client.get<pais>(`api/pais/${id}`);
  return response.data;
};

export interface paisresponse {
  page: number;
  pagesize: number;
  total: number;
  pages: number;
  data: pais[];
}

export interface pais {
  paisId: number;
  nombrePais: string;
  codigoIso: string;
  codigoTelefonico: string;
  region: string;
  estadoId: number;
  estado: Estado;
}

export interface Estado {
  estadoId: number;
  nombre: string;
  descripcion: string;
}
