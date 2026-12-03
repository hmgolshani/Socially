import { useQuery } from "@tanstack/react-query";
import { getNotifications } from "@/api/notification.api.ts";

export const NOTIFICATIONS_QUERY_KEY = ["notifications"] as const;

export const useNotifications = (enabled = true) => {
  return useQuery({
    queryKey: NOTIFICATIONS_QUERY_KEY,
    queryFn: getNotifications,
    enabled,
  });
};