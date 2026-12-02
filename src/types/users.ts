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
