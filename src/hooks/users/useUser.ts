import { useQuery } from "@tanstack/react-query";
import { getUserById } from "@/api/users.api.ts";

export const useUser = (id: string | undefined) => {
  return useQuery({
    queryKey: ["users", "detail", id],
    queryFn: ({ signal }) => {
      if (!id) {
        throw new Error("User ID is required");
      }

      return getUserById(id, signal);
    },
    enabled: Boolean(id),
  });
};
