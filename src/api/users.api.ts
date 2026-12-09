import api from "@/lib/axios.ts";
import type {
  GetFollowersResponse,
  GetFollowingsResponse,
  GetUserByIdResponse,
  UpdateUserProfileInput,
  UpdateUserProfileResponse,
  ToggleFollowUserResponse,
  GetUserProfileResponse,
  GetRecommendedUsersResponse,
  GetUserPostsResponse,
  GetUserLikesResponse,
  GetUserLikesApiResponse,
  SearchUsersResponse,
} from "@/types/users.ts";

const ensureSuccess = <T extends { success: boolean; message: string }>(
  response: T,
  fallbackMessage: string,
): T => {
  if (!response.success) {
    throw new Error(response.message || fallbackMessage);
  }

  return response;
};

export const getUserById = async (
  id: string,
  signal?: AbortSignal,
): Promise<GetUserByIdResponse> => {
  const response = await api.get<GetUserByIdResponse>(
    `/api/users/${encodeURIComponent(id)}`,
    { signal },
  );

  return ensureSuccess(response.data, "Could not load user");
};

export const updateUserProfile = async (
  id: string,
  values: UpdateUserProfileInput,
): Promise<UpdateUserProfileResponse> => {
  const response = await api.put<UpdateUserProfileResponse>(
    `/api/users/${encodeURIComponent(id)}`,
    values,
  );

  return ensureSuccess(response.data, "Could not update profile");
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

export const getRecommendedUsers = async (
  signal?: AbortSignal,
): Promise<GetRecommendedUsersResponse> => {
  const response = await api.get<GetRecommendedUsersResponse>(
    "/api/users/recommend",
    { signal },
  );

  return ensureSuccess(response.data, "Could not load recommended users");
};

export const getUserPosts = async <TPost = unknown>(
  id: string,
  signal?: AbortSignal,
): Promise<GetUserPostsResponse<TPost>> => {
  const response = await api.get<GetUserPostsResponse<TPost>>(
    `/api/users/${encodeURIComponent(id)}/posts`,
    { signal },
  );

  return ensureSuccess(response.data, "Could not load user posts");
};

export const getUserLikes = async <TPost = unknown>(
  id: string,
  signal?: AbortSignal,
): Promise<GetUserLikesResponse<TPost>> => {
  const response = await api.get<GetUserLikesApiResponse<TPost>>(
    `/api/users/${encodeURIComponent(id)}/likes`,
    { signal },
  );

  const payload = ensureSuccess(
    response.data,
    "Could not load liked posts",
  );

  if (!Array.isArray(payload.data)) {
    throw new Error("Invalid liked posts response");
  }

  const posts = payload.data
    .map((item) => {
      if (item && typeof item === "object" && "post" in item) {
        return (item as { post: TPost | null }).post;
      }

      return item as TPost;
    })
    .filter((post): post is TPost => post !== null && post !== undefined);

  return { ...payload, data: posts };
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
export const getFollowers = async (
  id: string,
  signal?: AbortSignal,
): Promise<GetFollowersResponse> => {
  const response = await api.get<GetFollowersResponse>(
    `/api/users/${encodeURIComponent(id)}/followers`,
    { signal },
  );

  return ensureSuccess(
    response.data,
    "Could not load followers",
  );
};

export const getFollowings = async (
  id: string,
  signal?: AbortSignal,
): Promise<GetFollowingsResponse> => {
  const response = await api.get<GetFollowingsResponse>(
    `/api/users/${encodeURIComponent(id)}/followings`,
    { signal },
  );

  return ensureSuccess(
    response.data,
    "Could not load followings",
  );
};

export const searchUsers = async (
  q: string,
  signal?: AbortSignal,
) => {
  const response = await api.get<SearchUsersResponse>(
    "/api/users/search",
    {
      params: { q },
      signal,
    },
  );

  return ensureSuccess(
    response.data,
    "Could not search users",
  );
};