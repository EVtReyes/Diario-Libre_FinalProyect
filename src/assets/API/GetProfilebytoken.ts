import { Client } from "./Client";

export const Getprofilebytoken = async () => {
  const token = localStorage.getItem("token");
  const response = await Client.get<ProfileResponse>("/api/profile", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export interface ProfileResponse {
  email: string;
  userName: string;
  reporteroId: number;
  roles: rol[];
}

export interface rol {
  name: string;
}
