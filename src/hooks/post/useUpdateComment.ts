import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateComment } from "@/api/post.api.ts";
import { POSTS_QUERY_KEY } from "@/hooks/post/usePosts.ts";

export const useUpdateComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateComment,
    onSuccess: () => {
      return queryClient.invalidateQueries({ queryKey: POSTS_QUERY_KEY });
    },
  });
};
