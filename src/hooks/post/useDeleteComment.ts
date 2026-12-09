import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteComment } from "@/api/post.api.ts";
import { POSTS_QUERY_KEY, refetchPostsWhen } from "@/hooks/post/usePosts.ts";
import type { Post } from "@/types/post.ts";

export const useDeleteComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteComment,
    onMutate: async ({ postId, commentId }) => {
      await queryClient.cancelQueries({ queryKey: POSTS_QUERY_KEY });
      const previousPosts = queryClient.getQueryData<Post[]>(POSTS_QUERY_KEY);

      queryClient.setQueryData<Post[]>(POSTS_QUERY_KEY, (posts) =>
        posts?.map((post) =>
          post.id !== postId
            ? post
            : {
                ...post,
                comments: post.comments.filter(
                  (comment) => comment.id !== commentId,
                ),
                _count: {
                  ...post._count,
                  comments: post._count.comments - 1,
                },
              },
        ),
      );

      return { previousPosts };
    },
    onError: (_error, _values, context) => {
      queryClient.setQueryData(POSTS_QUERY_KEY, context?.previousPosts);
    },
    onSuccess: (_data, { postId, commentId }) => {
      return refetchPostsWhen(
        queryClient,
        postId,
        (post) => !post.comments.some((comment) => comment.id === commentId),
      );
    },
  });
};
