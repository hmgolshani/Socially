import { useQuery } from "@tanstack/react-query";
import { getUserLikes } from "@/api/users.api.ts";
import type { GetUserLikesResponse } from "@/types/users.ts";

export const useUserLikes = <TPost = unknown>(id: string | undefined) => {
  return useQuery<GetUserLikesResponse<TPost>, Error>({
    queryKey: ["users", "likes", id],
    queryFn: ({ signal }) => {
      if (!id) {
        throw new Error("User ID is required");
      }

      return getUserLikes<TPost>(id, signal);
    },
    enabled: Boolean(id),
  });
};
