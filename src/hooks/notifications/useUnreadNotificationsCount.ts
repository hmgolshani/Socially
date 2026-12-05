import { useQuery } from "@tanstack/react-query";
import { getNotifications } from "@/api/notification.api.ts";
import { NOTIFICATIONS_QUERY_KEY } from "@/hooks/notifications/useNotifications.ts";

export const useUnreadNotificationsCount = (enabled = true) => {
  const { data } = useQuery({
    queryKey: NOTIFICATIONS_QUERY_KEY,
    queryFn: getNotifications,
    enabled,
    refetchInterval: 60_000,
    select: (response) =>
      response.data.filter((notification) => !notification.read).length,
  });

  return enabled ? (data ?? 0) : 0;
};