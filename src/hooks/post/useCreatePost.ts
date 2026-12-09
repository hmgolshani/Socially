import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPost } from "@/api/post.api.ts";
import { POSTS_QUERY_KEY } from "@/hooks/post/usePosts.ts";

export const useCreatePost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      return queryClient.invalidateQueries({ queryKey: POSTS_QUERY_KEY });
    },
  });
};
