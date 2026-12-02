import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deletePost } from "@/api/post.api.ts";
import { POSTS_QUERY_KEY } from "@/hooks/post/usePosts.ts";
import type { Post } from "@/types/post.ts";

export const useDeletePost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deletePost,
    onMutate: async (postId) => {
      await queryClient.cancelQueries({ queryKey: POSTS_QUERY_KEY });
      const previousPosts = queryClient.getQueryData<Post[]>(POSTS_QUERY_KEY);

      queryClient.setQueryData<Post[]>(POSTS_QUERY_KEY, (posts) =>
        posts?.filter((post) => post.id !== postId),
      );

      return { previousPosts };
    },
    onError: (_error, _postId, context) => {
      queryClient.setQueryData(POSTS_QUERY_KEY, context?.previousPosts);
    },
    onSettled: () => {
      return queryClient.invalidateQueries({ queryKey: POSTS_QUERY_KEY });
    },
  });
};
