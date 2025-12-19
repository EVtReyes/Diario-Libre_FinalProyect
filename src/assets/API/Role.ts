import { Client } from "./Client";

export const setrole = async (role: rolerequest) => {
  const response = await Client.post<rolerequest>("api/roles", role);

  return response.data;
};

export interface rolerequest {
  Email: string;
  Role: string;
}

export interface roleresponse {
  Email: string;
  Role: string;
}
