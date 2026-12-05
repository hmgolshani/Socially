import {
  HeartIcon,
  type LucideIcon,
  MessageCircleIcon,
  UserPlusIcon,
} from "lucide-react";
import UserLink from "@/components/shared/UserLink.tsx";
import UserAvatar from "@/components/shared/UserAvatar.tsx";
import { formatTimeAgo } from "@/lib/date.ts";
import { cn } from "@/lib/utils.ts";
import type { Notification, NotificationType } from "@/types/notification.ts";

type NotificationCardProps = {
  notification: Notification;
  onMarkAsRead?: (id: string) => void;
};

const notificationConfig: Record<
  NotificationType,
  {
    icon: LucideIcon;
    iconClassName: string;
    actionText: string;
  }
> = {
  LIKE: {
    icon: HeartIcon,
    iconClassName: "text-content-red",
    actionText: "liked your post",
  },
  COMMENT: {
    icon: MessageCircleIcon,
    iconClassName: "text-brand-main",
    actionText: "commented on your post",
  },
  FOLLOW: {
    icon: UserPlusIcon,
    iconClassName: "text-emerald-500",
    actionText: "started following you",
  },
};

const NotificationCard = ({
  notification,
  onMarkAsRead,
}: NotificationCardProps) => {
  const {
    icon: Icon,
    iconClassName,
    actionText,
  } = notificationConfig[notification.type];

  const creatorUsername =
    notification.creator.username ?? notification.creator.email.split("@")[0];

  const handleClick = () => {
    if (!notification.read) {
      onMarkAsRead?.(notification.id);
    }
  };

  return (
    <div
      onClick={handleClick}
      className={cn(
        "flex items-start gap-3 border-b border-layout-border px-4 py-4 transition-colors hover:bg-muted/50 sm:px-6",
        !notification.read && "cursor-pointer bg-muted/40",
      )}
    >
      <UserLink username={creatorUsername} className="shrink-0 rounded-full">
        <UserAvatar
          src={notification.creator.image}
          name={notification.creator.name}
          username={creatorUsername}
          size="md"
        />
      </UserLink>

      <div className="min-w-0 flex-1 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-2 text-sm">
            <Icon className={cn("mt-0.5 size-4 shrink-0", iconClassName)} />

            <p className="text-content-primary">
              <UserLink
                username={creatorUsername}
                className="font-semibold hover:underline"
              >
                {notification.creator.name}
              </UserLink>{" "}
              {actionText}
            </p>
          </div>

          {!notification.read && (
            <span
              aria-label="Unread notification"
              className="mt-1.5 size-2 shrink-0 rounded-full bg-brand-main"
            />
          )}
        </div>

        <div className="space-y-2 sm:pl-6">
          {notification.post?.content && (
            <div className="rounded-md bg-muted/50 px-3 py-2 text-xs text-content-secondary sm:text-sm">
              <p className="line-clamp-2 break-words">
                {notification.post.content}
              </p>
            </div>
          )}

          {notification.type === "COMMENT" && notification.comment?.content && (
            <div className="rounded-md bg-button-tertiary-normal px-3 py-2 text-xs text-content-primary sm:text-sm">
              <p className="line-clamp-3 break-words">
                {notification.comment.content}
              </p>
            </div>
          )}

          <p className="text-xs text-content-secondary">
            {formatTimeAgo(notification.createdAt)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotificationCard;