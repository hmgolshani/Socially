import { useQuery } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { getUserProfile } from "@/api/users.api.ts";

export const useUserProfile = (username: string) => {
  return useQuery({
    queryKey: ["users", "profile", username],
    queryFn: ({ signal }) => getUserProfile(username, signal),
    enabled: Boolean(username),
    retry: (count, error) => {
      if (isAxiosError(error) && error.response?.status === 404) return false;
      return count < 1;
    },
  });
};
