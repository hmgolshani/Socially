import type {
  LoginFormValues,
  LoginResponse,
  LogoutResponse,
  RegisterFormValues,
  RegisterResponse,
  SessionResponse,
} from "@/types/auth.ts";
import api from "@/lib/axios.ts";

export const login = async (
  values: LoginFormValues,
): Promise<LoginResponse> => {
  const response = await api.post<LoginResponse>(
    "api/authentication/login",
    values,
  );
  return response.data;
};

export const register = async (
  values: RegisterFormValues,
): Promise<RegisterResponse> => {
  const response = await api.post<RegisterResponse>(
    "api/authentication/register",
    values,
  );
  return response.data;
};

export const getSession = async (): Promise<SessionResponse> => {
  const response = await api.get<SessionResponse>("api/authentication/session");
  return response.data;
};

export const logout = async (): Promise<LogoutResponse> => {
  const response = await api.post<LogoutResponse>("api/authentication/logout");
  return response.data;
};
