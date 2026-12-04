import type { AuthUser } from "@/types/auth.ts";
import { z } from "zod";
import { updateUserProfileSchema } from "@/schemas/users.ts";
export interface UserDetails extends AuthUser {
  bio: string | null;
  location: string | null;
  website: string | null;
  _count: {
    followers: number;
    followings: number;
  };
}

export interface GetUserByIdResponse {
  message: string;
  success: boolean;
  data: UserDetails;
}
export type UpdateUserProfileInput = z.infer<typeof updateUserProfileSchema>;
export interface UpdateUserProfileResponse {
  message: string;
  success: boolean;
}

export interface ToggleFollowUserResponse {
  message: string;
  success: boolean;
}

export interface UserProfile extends UserDetails {
  _count: UserDetails["_count"] & { posts: number };
  followers: { followerId: string }[];
}

export interface GetUserProfileResponse {
  message: string;
  success: boolean;
  data: UserProfile;
}

export interface UsersApiResponse<TData> {
  message: string;
  success: boolean;
  data: TData;
}
export interface FollowUser {
  id: string;
  name: string;
  email: string;
  image: string | null;
}

export interface Follower {
  createdAt: string;
  follower: FollowUser;
}

export interface Following {
  createdAt: string;
  following: FollowUser;
}

export type GetFollowersResponse = UsersApiResponse<Follower[]>;

export type GetFollowingsResponse = UsersApiResponse<Following[]>;

export type GetRecommendedUsersResponse = UsersApiResponse<UserDetails[]>;
export type GetUserPostsResponse<TPost = unknown> = UsersApiResponse<TPost[]>;
export type UserLikeRecord<TPost = unknown> = { post: TPost | null };
export type GetUserLikesApiResponse<TPost = unknown> = UsersApiResponse<
  Array<TPost | UserLikeRecord<TPost>>
>;
export type GetUserLikesResponse<TPost = unknown> = UsersApiResponse<TPost[]>;

export type SearchUsersResponse = UsersApiResponse<FollowUser[]>;