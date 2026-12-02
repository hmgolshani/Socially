import { isAxiosError } from "axios";

export const getErrorMessage = (error: unknown, fallback: string) => {
  if (isAxiosError(error)) {
    const data = error.response?.data;
    return (
      (typeof data?.error === "string" ? data.error : data?.message) || fallback
    );
  }
  return fallback;
};
