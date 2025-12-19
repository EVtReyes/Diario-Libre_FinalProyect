import { Client } from "./Client";

export const tryLogin = async (email: string, password: string) => {
  const response = await Client.post<LoginResponse>("/login", {
    email,
    password,
  });
  return response.data;
};
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
}
