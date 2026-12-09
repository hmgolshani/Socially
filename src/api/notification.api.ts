import api from "@/lib/axios.ts";
import type {
  MarkNotificationsAsReadResponse,
  MarkNotificationsAsReadValues,
  NotificationsResponse,
} from "@/types/notification.ts";

export const getNotifications = async (): Promise<NotificationsResponse> => {
  const response = await api.get<NotificationsResponse>("api/notifications");
  return response.data;
};

export const markNotificationsAsRead = async (
  values: MarkNotificationsAsReadValues,
): Promise<MarkNotificationsAsReadResponse> => {
  const response = await api.patch<MarkNotificationsAsReadResponse>(
    "api/notifications",
    values,
  );
  return response.data;
};