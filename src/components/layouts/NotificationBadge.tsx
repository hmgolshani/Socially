import { Badge } from "@/components/ui/badge.tsx";
import { cn } from "@/lib/utils.ts";

type NotificationBadgeProps = {
  count: number;
  dot?: boolean;
  className?: string;
};

const NotificationBadge = ({
  count,
  dot = false,
  className,
}: NotificationBadgeProps) => {
  if (count <= 0) return null;

  const ariaLabel = `${count} unread notifications`;

  if (dot) {
    return (
      <Badge
        variant="destructive"
        aria-label={ariaLabel}
        className={cn(
          "pointer-events-none size-2.5 rounded-full border-0 bg-destructive p-0 ring-2 ring-background dark:bg-destructive",
          className,
        )}
      />
    );
  }

  const displayCount = count > 99 ? "99+" : count;

  return (
    <Badge
      variant="destructive"
      aria-label={ariaLabel}
      className={cn(
        "pointer-events-none h-4 min-w-4 justify-center rounded-full border-0 bg-destructive px-1 py-0 text-[10px] leading-none font-bold text-white tabular-nums dark:bg-destructive dark:text-white",
        className,
      )}
    >
      {displayCount}
    </Badge>
  );
};

export default NotificationBadge;