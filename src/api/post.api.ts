import api from "@/lib/axios.ts";
import type {
  CreateCommentValues,
  CreatePostValues,
  Post,
  PostMutationResponse,
  PostsResponse,
} from "@/types/post.ts";

export const getPosts = async (): Promise<Post[]> => {
  const response = await api.get<PostsResponse>("api/posts");
  return response.data.data;
};

export const createPost = async (
  values: CreatePostValues,
): Promise<PostMutationResponse> => {
  const response = await api.post<PostMutationResponse>("api/posts", values);
  return response.data;
};

export const deletePost = async (
  postId: string,
): Promise<PostMutationResponse> => {
  const response = await api.delete<PostMutationResponse>(
    `api/posts/${postId}`,
  );
  return response.data;
};

export const toggleLike = async (
  postId: string,
): Promise<PostMutationResponse> => {
  const response = await api.patch<PostMutationResponse>(`api/posts/${postId}`);
  return response.data;
};

export const createComment = async ({
  postId,
  content,
}: CreateCommentValues): Promise<PostMutationResponse> => {
  const response = await api.post<PostMutationResponse>(
    `api/posts/${postId}/comment`,
    { content },
  );
  return response.data;
};
