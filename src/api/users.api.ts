import api from "@/lib/axios.ts";
import type {
  GetUserByIdResponse,
  UpdateUserProfileInput,
  UpdateUserProfileResponse,
  ToggleFollowUserResponse,
  GetUserProfileResponse,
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
export const toggleFollowUser = async (
  id: string,
): Promise<ToggleFollowUserResponse> => {
  const response = await api.patch<ToggleFollowUserResponse>(
    `/api/users/${encodeURIComponent(id)}`,
  );

  if (!response.data.success) {
    throw new Error(response.data.message || "Could not update follow status");
  }
  return response.data;
};

export const getUserProfile = async (
  username: string,
  signal?: AbortSignal,
): Promise<GetUserProfileResponse> => {
  const response = await api.get<GetUserProfileResponse>(
    `/api/users/${encodeURIComponent(username)}/profile`,
    { signal },
  );
  if (!response.data.success) {
    throw new Error(response.data.message || "Could not load profile");
  }
  return response.data;
};
