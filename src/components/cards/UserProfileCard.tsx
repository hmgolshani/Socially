import { CalendarDays, SquarePen } from "lucide-react";
import { useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import UserAvatar from "@/components/shared/UserAvatar.tsx";
import FollowListModal from "@/components/modals/FollowListModal";
import { LinkIcon, MapPinIcon } from "lucide-react";
import { getWebsiteHref } from "@/lib/user.ts";
import {
  useFollowList,
  type FollowListType,
} from "@/hooks/users/useFollowList";
import { formatFullDate, formatTimeAgo } from "@/lib/date.ts";

type ProfileActionLabel = "Edit Profile" | "Follow" | "Unfollow";

export type UserProfileCardProps = {
  displayName: string;
  username?: string;
  avatarUrl?: string | null;
  bio?: string | null;
  location?: string | null;
  website?: string | null;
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
  bio,
  location,
  website,
  followingCount,
  followersCount,
  postsCount,
  joinedDate,
  buttonText,
  onAction,
  action,
}: UserProfileCardProps) {
  const isEditAction = buttonText === "Edit Profile";
  const websiteUrl = website?.trim() ? getWebsiteHref(website) : undefined;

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
        <p className="mt-3 max-w-xl text-sm whitespace-pre-wrap text-content-secondary">
          {bio?.trim() || "No bio yet."}
        </p>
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

      <div className="mt-5 flex flex-col gap-3 text-left text-sm text-content-secondary">
        <div className="flex items-center gap-2">
          <MapPinIcon aria-hidden="true" className="size-4 shrink-0" />
          <span className="truncate">{location?.trim() || "No location"}</span>
        </div>
        <div className="flex items-center gap-2">
          <LinkIcon aria-hidden="true" className="size-4 shrink-0" />
          {website?.trim() && websiteUrl ? (
            <a
              className="truncate underline-offset-4 hover:underline"
              href={websiteUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              {website}
            </a>
          ) : website?.trim() ? (
            <span className="truncate">{website}</span>
          ) : (
            <span>No website</span>
          )}
        </div>
      </div>

      <p className="mt-5 flex items-center gap-2 text-xs text-content-secondary">
        <CalendarDays aria-hidden="true" className="size-4" />
        <span className="hover:cursor-pointer">
          Joined{" "}
          <time dateTime={joinedDate} title={formatFullDate(joinedDate)}>
            {formatTimeAgo(joinedDate)}
          </time>
        </span>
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
