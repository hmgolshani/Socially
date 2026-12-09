export type User = {
  name: string;
  username: string;
  image?: string;
};

export type PostAuthor = {
  name: string;
  email: string;
  image: string | null;
};

export type Comment = {
  id: string;
  content: string;
  createdAt: string;
  author: PostAuthor;
};

export type Post = {
  id: string;
  authorId: string;
  content: string;
  image: string | null;
  createdAt: string;
  updatedAt: string;
  author: PostAuthor;
  likes: { userId: string }[];
  comments: Comment[];
  _count: {
    likes: number;
    comments: number;
  };
};

export type CreatePostValues = {
  content: string;
  image?: string;
};

export type CreateCommentValues = {
  postId: string;
  content: string;
};

export type UpdatePostValues = {
  postId: string;
  content?: string;
  image?: string;
};

export type UpdateCommentValues = {
  postId: string;
  commentId: string;
  content: string;
};

export type DeleteCommentValues = {
  postId: string;
  commentId: string;
};

export type ToggleLikeValues = {
  postId: string;
  userId: string;
};

export interface PostsResponse {
  message: string;
  success: boolean;
  data: Post[];
}

export interface PostMutationResponse {
  message: string;
  success: boolean;
}
