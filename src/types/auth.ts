import { loginSchema, registerSchema } from "@/schemas/auth.ts";
import { z } from "zod";

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  image: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface LoginResponse {
  message: string;
  success: boolean;
  data:{
    redirect : boolean;
    token: string;
    url?: string | null;
    user:AuthUser;
  }
}

export interface RegisterResponse {
  message: string;
  success: boolean;
  data:{
    token: string;
    user:AuthUser;
  }
}

export interface Session {
  id: string;
  userId: string;
  token: string;
  expiresAt: string;
  createdAt: string;
  updatedAt: string;
  ipAddress: string | null;
  userAgent: string | null;
}

export interface SessionResponse {
  message: string;
  success: boolean;
  data: {
    session: Session;
    user: AuthUser;
  };
}

export interface LogoutResponse {
  message: string;
  success: boolean;
}