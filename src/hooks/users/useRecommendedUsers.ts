import { useQuery } from "@tanstack/react-query";
import { getRecommendedUsers } from "@/api/users.api.ts";

export const useRecommendedUsers = () => {
  return useQuery({
    queryKey: ["users", "recommend"],
    queryFn: ({ signal }) => getRecommendedUsers(signal),
  });
};
