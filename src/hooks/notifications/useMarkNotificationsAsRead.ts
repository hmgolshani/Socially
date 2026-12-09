import { useMutation, useQueryClient } from "@tanstack/react-query";
import { markNotificationsAsRead } from "@/api/notification.api.ts";
import { NOTIFICATIONS_QUERY_KEY } from "@/hooks/notifications/useNotifications.ts";
import type {
  MarkNotificationsAsReadValues,
  NotificationsResponse,
} from "@/types/notification.ts";

export const useMarkNotificationsAsRead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: markNotificationsAsRead,
    onMutate: async ({ ids }: MarkNotificationsAsReadValues) => {
      await queryClient.cancelQueries({
        queryKey: NOTIFICATIONS_QUERY_KEY,
      });

      const previousNotifications =
        queryClient.getQueryData<NotificationsResponse>(
          NOTIFICATIONS_QUERY_KEY,
        );

      const idSet = new Set(ids);

      queryClient.setQueryData<NotificationsResponse>(
        NOTIFICATIONS_QUERY_KEY,
        (old) => {
          if (!old) return old;
          return {
            ...old,
            data: old.data.map((notification) =>
              idSet.has(notification.id)
                ? { ...notification, read: true }
                : notification,
            ),
          };
        },
      );

      return { previousNotifications };
    },
    onError: (_error, _variables, context) => {
      if (context?.previousNotifications) {
        queryClient.setQueryData(
          NOTIFICATIONS_QUERY_KEY,
          context.previousNotifications,
        );
      }
    },
    onSettled: () => {
      return queryClient.invalidateQueries({
        queryKey: NOTIFICATIONS_QUERY_KEY,
      });
    },
  });
};