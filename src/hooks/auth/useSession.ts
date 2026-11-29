import { useQuery } from "@tanstack/react-query";
import { getSession } from "@/api/auth.api.ts";

export const useSession = () => {
  return useQuery({
    queryKey: ["session"],
    queryFn: getSession,
  });
};
