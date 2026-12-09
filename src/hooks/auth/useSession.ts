import { useQuery } from "@tanstack/react-query";
import { getSession } from "@/api/auth.api.ts";
import { isAxiosError } from "axios";

export const useSession = () => {
  return useQuery({
    queryKey: ["session"],
    staleTime:5*60_000,
    gcTime:30*60_000,
    queryFn: async () => {
      try {
        return await getSession();
      } catch (error) {
        if (
          isAxiosError(error) &&
          error.response?.status === 404 &&
          error.response?.data?.message === "Session not found"
        ) {
          return null;
        }
        throw error;
      }
    },
  });
};
