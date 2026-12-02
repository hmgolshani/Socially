import { CalendarDays, SquarePen } from "lucide-react";
import { useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import UserAvatar from "@/components/ui/UserAvatar.tsx";
import FollowListModal from "@/components/modals/FollowListModal";
import {
  useFollowList,
  type FollowListType,
} from "@/hooks/users/useFollowList";

type ProfileActionLabel = "Edit Profile" | "Follow" | "Unfollow";

export type UserProfileCardProps = {
  displayName: string;
  username?: string;
  avatarUrl?: string | null;
  followingCount: number;
  followersCount: number;
  postsCount?: number;
  joinedDate: string;
  buttonText: ProfileActionLabel;
  onAction?: () => void;
  userId: string;
  action?: ReactNode;
};

export default function UserProfileCard({
  userId,
  displayName,
  username,
  avatarUrl,
  followingCount,
  followersCount,
  postsCount,
  joinedDate,
  buttonText,
  onAction,
  action,
}: UserProfileCardProps) {
  const isEditAction = buttonText === "Edit Profile";

  const [followListType, setFollowListType] =
    useState<FollowListType>("followers");

  const [isFollowListOpen, setIsFollowListOpen] = useState(false);
  const followListQuery = useFollowList(
    userId,
    followListType,
    isFollowListOpen,
  );

  const openFollowList = (type: FollowListType) => {
    setFollowListType(type);
    setIsFollowListOpen(true);
  };

  return (
    <article className="w-full rounded-xl border border-layout-border bg-layout-card p-6 shadow-sm">
      <div className="flex flex-col items-center text-center">
        <UserAvatar
          name={displayName}
          username={username}
          src={avatarUrl}
          size="xl"
          className="size-28 text-5xl after:border-0"
        />

        <h1 className="mt-4 text-xl font-semibold text-content-primary">
          {displayName}
        </h1>

        {username && (
          <p className="mt-1 text-sm text-content-secondary">
            @{username.replace(/^@/, "")}
          </p>
        )}
      </div>

      <div className="mt-6 grid grid-cols-3 text-center">
        <button
          type="button"
          onClick={() => openFollowList("following")}
          className="cursor-pointer hover:opacity-70"
        >
          <span className="block text-base font-semibold text-content-primary">
            {followingCount}
          </span>
          <span className="block text-xs text-content-secondary">
            Following
          </span>
        </button>

        <button
          type="button"
          onClick={() => openFollowList("followers")}
          className="cursor-pointer hover:opacity-70"
        >
          <span className="block text-base font-semibold text-content-primary">
            {followersCount}
          </span>
          <span className="block text-xs text-content-secondary">
            Followers
          </span>
        </button>

        <div>
          <p className="text-base font-semibold text-content-primary">
            {postsCount ?? "—"}
          </p>
          <p className="text-xs text-content-secondary">Posts</p>
        </div>
      </div>

      {action ? (
        <div className="mt-6">{action}</div>
      ) : (
        <Button
          className="mt-6 h-9 w-full rounded-md"
          size="lg"
          type="button"
          onClick={onAction}
        >
          {isEditAction && <SquarePen aria-hidden="true" className="size-4" />}
          {buttonText}
        </Button>
      )}

      <p className="mt-5 flex items-center gap-2 text-xs text-content-secondary">
        <CalendarDays aria-hidden="true" className="size-4" />
        <span>Joined {joinedDate}</span>
      </p>

      <FollowListModal
        open={isFollowListOpen}
        onOpenChange={setIsFollowListOpen}
        type={followListType}
        users={followListQuery.data ?? []}
        isPending={followListQuery.isPending}
        isError={followListQuery.isError}
        isFetching={followListQuery.isFetching}
        isPaused={followListQuery.isPaused}
        onRetry={() => void followListQuery.refetch()}
      />
    </article>
  );
}
