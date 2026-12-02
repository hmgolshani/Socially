import { useQuery } from "@tanstack/react-query";
import { getUserPosts } from "@/api/users.api.ts";
import type { GetUserPostsResponse } from "@/types/users.ts";

export const useUserPosts = <TPost = unknown>(id: string | undefined) => {
  return useQuery<GetUserPostsResponse<TPost>, Error>({
    queryKey: ["users", "posts", id],
    queryFn: ({ signal }) => {
      if (!id) {
        throw new Error("User ID is required");
      }

      return getUserPosts<TPost>(id, signal);
    },
    enabled: Boolean(id),
  });
};
