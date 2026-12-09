import { useQuery, type QueryClient } from "@tanstack/react-query";
import { getPosts } from "@/api/post.api.ts";
import type { Post } from "@/types/post.ts";

export const POSTS_QUERY_KEY = ["posts"];

export const refetchPostsWhen = async (
  queryClient: QueryClient,
  postId: string,
  isUpdated: (post: Post) => boolean,
) => {
  for (let i = 0; i < 10; i++) {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const post = (await getPosts()).find((post) => post.id === postId);
    if (!post || isUpdated(post)) break;
  }
  return queryClient.invalidateQueries({ queryKey: POSTS_QUERY_KEY });
};

export const usePosts = () => {
  return useQuery({
    queryKey: POSTS_QUERY_KEY,
    queryFn: getPosts,
  });
};
