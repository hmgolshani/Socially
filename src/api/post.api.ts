import api from "@/lib/axios.ts";
import type {
  CreateCommentValues,
  CreatePostValues,
  DeleteCommentValues,
  Post,
  PostMutationResponse,
  PostsResponse,
  UpdateCommentValues,
  UpdatePostValues,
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

export const updatePost = async ({
  postId,
  ...values
}: UpdatePostValues): Promise<PostMutationResponse> => {
  const response = await api.put<PostMutationResponse>(
    `api/posts/${postId}`,
    values,
  );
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

export const updateComment = async ({
  postId,
  commentId,
  content,
}: UpdateCommentValues): Promise<PostMutationResponse> => {
  const response = await api.put<PostMutationResponse>(
    `api/posts/${postId}/comment/${commentId}`,
    { content },
  );
  return response.data;
};

export const deleteComment = async ({
  postId,
  commentId,
}: DeleteCommentValues): Promise<PostMutationResponse> => {
  const response = await api.delete<PostMutationResponse>(
    `api/posts/${postId}/comment/${commentId}`,
  );
  return response.data;
};
