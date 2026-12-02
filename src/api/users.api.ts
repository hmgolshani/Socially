import api from "@/lib/axios.ts";
import type {
  GetUserByIdResponse,
  UpdateUserProfileInput,
  UpdateUserProfileResponse,
} from "@/types/users.ts";

export const getUserById = async (id: string): Promise<GetUserByIdResponse> => {
  const response = await api.get<GetUserByIdResponse>(
    `/api/users/${encodeURIComponent(id)}`,
  );

  return response.data;
};

export const updateUserProfile = async (
  id: string,
  values: UpdateUserProfileInput,
): Promise<UpdateUserProfileResponse> => {
  const response = await api.put<UpdateUserProfileResponse>(
    `/api/users/${encodeURIComponent(id)}`,
    values,
  );

  return response.data;
};
