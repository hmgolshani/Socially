import { AlertCircleIcon, BellOffIcon } from "lucide-react";
import NotificationCard from "@/components/cards/NotificationCard.tsx";
import NotificationSkeleton from "@/components/skeletons/NotificationSkeleton.tsx";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { useMarkNotificationsAsRead } from "@/hooks/notifications/useMarkNotificationsAsRead.ts";
import { useNotifications } from "@/hooks/notifications/useNotifications.ts";

const NotificationPage = () => {
  const { data, isLoading, isError, refetch, isRefetching } =
    useNotifications();
  const {
    mutate: markAsRead,
    isPending: isMarkingAsRead,
    isError: isMarkError,
  } = useMarkNotificationsAsRead();

  const notifications = data?.data ?? [];
  const unreadIds = notifications
    .filter((item) => !item.read)
    .map((item) => item.id);
  const unreadCount = unreadIds.length;

  const handleMarkAllAsRead = () => {
    if (unreadIds.length === 0) return;
    markAsRead({ ids: unreadIds });
  };

  const handleMarkAsRead = (id: string) => {
    markAsRead({ ids: [id] });
  };

  return (
    <section className="flex min-h-[calc(100vh-8rem)] flex-col overflow-hidden rounded-xl border border-layout-border bg-layout-card shadow-sm">
      <div className="flex items-center justify-between border-b border-layout-border px-4 py-4 sm:px-6">
        <h1 className="text-base font-semibold text-content-primary">
          Notifications
        </h1>
        {!isLoading && !isError && (
          <div className="flex items-center gap-3">
            <span className="text-xs text-content-secondary">
              {unreadCount} unread
            </span>
            {unreadCount > 0 && (
              <Button
                type="button"
                variant="outline"
                size="xs"
                onClick={handleMarkAllAsRead}
                loading={isMarkingAsRead}
                className="rounded-full"
              >
                Mark as read
              </Button>
            )}
          </div>
        )}
      </div>

      {isMarkError && (
        <div
          role="alert"
          className="border-b border-destructive/20 bg-destructive/10 px-4 py-2 text-xs text-destructive sm:px-6"
        >
          Failed to mark notification as read. Please try again.
        </div>
      )}

      {isLoading ? (
        <NotificationSkeleton />
      ) : isError ? (
        <Empty className="py-16">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <AlertCircleIcon className="text-destructive" />
            </EmptyMedia>
            <EmptyTitle>Failed to load notifications</EmptyTitle>
            <EmptyDescription>
              Something went wrong while fetching your notifications. Please try
              again.
            </EmptyDescription>
          </EmptyHeader>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            loading={isRefetching}
          >
            Try again
          </Button>
        </Empty>
      ) : notifications.length === 0 ? (
        <Empty className="py-16">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <BellOffIcon />
            </EmptyMedia>
            <EmptyTitle>No notifications yet</EmptyTitle>
            <EmptyDescription>
              When someone follows you, likes, or comments on your posts, you'll
              see them here.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <div>
          {notifications.map((notification) => (
            <NotificationCard
              key={notification.id}
              notification={notification}
              onMarkAsRead={handleMarkAsRead}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default NotificationPage;
