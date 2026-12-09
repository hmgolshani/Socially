import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toggleLike } from "@/api/post.api.ts";
import { POSTS_QUERY_KEY } from "@/hooks/post/usePosts.ts";
import type { Post, ToggleLikeValues } from "@/types/post.ts";

const TOGGLE_LIKE_KEY = ["toggleLike"];

export const useToggleLike = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: TOGGLE_LIKE_KEY,
    mutationFn: ({ postId }: ToggleLikeValues) => toggleLike(postId),
    onMutate: async ({ postId, userId }) => {
      await queryClient.cancelQueries({ queryKey: POSTS_QUERY_KEY });
      const previousPosts = queryClient.getQueryData<Post[]>(POSTS_QUERY_KEY);

      queryClient.setQueryData<Post[]>(POSTS_QUERY_KEY, (posts) =>
        posts?.map((post) => {
          if (post.id !== postId) return post;

          const isLiked = post.likes.some((like) => like.userId === userId);
          return {
            ...post,
            likes: isLiked
              ? post.likes.filter((like) => like.userId !== userId)
              : [...post.likes, { userId }],
            _count: {
              ...post._count,
              likes: post._count.likes + (isLiked ? -1 : 1),
            },
          };
        }),
      );

      return { previousPosts };
    },
    onError: (_error, _values, context) => {
      queryClient.setQueryData(POSTS_QUERY_KEY, context?.previousPosts);
    },
    onSettled: () => {
      if (queryClient.isMutating({ mutationKey: TOGGLE_LIKE_KEY }) === 1) {
        return queryClient.invalidateQueries({ queryKey: POSTS_QUERY_KEY });
      }
    },
  });
};
