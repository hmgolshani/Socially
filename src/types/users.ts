import type { AuthUser } from "@/types/auth.ts";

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
export interface UpdateUserProfileInput {
  name: string;
  bio: string;
  location: string;
  website: string;
}
export interface UpdateUserProfileResponse {
  message: string;
  success: boolean;
}
