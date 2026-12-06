import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createComment } from "@/api/post.api.ts";
import { refetchPostsWhen } from "@/hooks/post/usePosts.ts";

export const useCreateComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createComment,
    onSuccess: (_data, { postId, content }) => {
      return refetchPostsWhen(queryClient, postId, (post) =>
        post.comments.some((comment) => comment.content === content),
      );
    },
  });
};
