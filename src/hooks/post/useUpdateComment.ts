import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateComment } from "@/api/post.api.ts";
import { refetchPostsWhen } from "@/hooks/post/usePosts.ts";

export const useUpdateComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateComment,
    onSuccess: (_data, { postId, commentId, content }) => {
      return refetchPostsWhen(queryClient, postId, (post) =>
        post.comments.some(
          (comment) => comment.id === commentId && comment.content === content,
        ),
      );
    },
  });
};
