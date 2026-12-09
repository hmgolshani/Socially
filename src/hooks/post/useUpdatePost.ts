import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updatePost } from "@/api/post.api.ts";
import { POSTS_QUERY_KEY } from "@/hooks/post/usePosts.ts";

export const useUpdatePost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updatePost,
    onSuccess: () => {
      return queryClient.invalidateQueries({ queryKey: POSTS_QUERY_KEY });
    },
  });
};
