import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createComment } from "@/api/post.api.ts";
import { POSTS_QUERY_KEY } from "@/hooks/post/usePosts.ts";

export const useCreateComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createComment,
    onSuccess: () => {
      return queryClient.invalidateQueries({ queryKey: POSTS_QUERY_KEY });
    },
  });
};
