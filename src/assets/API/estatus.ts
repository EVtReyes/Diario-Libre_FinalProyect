import { Client } from "./Client";

export const Getestatus = async () => {
  const response = await Client.get<estatusresponse>("api/estatus");

  return response.data;
};

export interface estatusresponse {
  data: estatus[];
}

export interface estatus {
  estatusId: number;
  nombre: string;
  Descripcion: string;
}
