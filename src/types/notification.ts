export type NotificationType = "LIKE" | "COMMENT" | "FOLLOW";

export type NotificationCreator = {
  id: string;
  name: string;
  username?: string;
  image: string | null;
  email: string;
};

export type NotificationPost = {
  content: string;
};

export type NotificationComment = {
  content: string;
};

export type Notification = {
  id: string;
  userId: string;
  creatorId: string;
  postId: string | null;
  commentId: string | null;
  type: NotificationType;
  read: boolean;
  createdAt: string;
  creator: NotificationCreator;
  post: NotificationPost | null;
  comment: NotificationComment | null;
};

export interface NotificationsResponse {
  message: string;
  success: boolean;
  data: Notification[];
}

export type MarkNotificationsAsReadValues = {
  ids: string[];
};

export interface MarkNotificationsAsReadResponse {
  message: string;
  success: boolean;
}
