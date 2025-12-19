import { Client } from "./Client";

export const Createregister = async (user: RegisterRequest) => {
  const response = await Client.post<RegisterResponse>("/api/register", user);
  return response.data;
};

export interface RegisterRequest {
  Email: string;
  Password: string;
}

export interface RegisterResponse {
  id: string;
}
