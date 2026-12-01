import api from "@/lib/axios.ts";
import type { GetUserByIdResponse } from "@/types/users.ts";

export const getUserById = async (id: string): Promise<GetUserByIdResponse> => {
  const response = await api.get<GetUserByIdResponse>(
    `/api/users/${encodeURIComponent(id)}`,
  );

  return response.data;
};
