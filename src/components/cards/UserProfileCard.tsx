import { CalendarDays, LinkIcon, MapPinIcon, SquarePen } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import UserAvatar from "@/components/ui/UserAvatar.tsx";
import { getWebsiteHref } from "@/lib/user.ts";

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
  action?: ReactNode;
};

export default function UserProfileCard({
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
      <p className="mt-3 max-w-xl whitespace-pre-wrap text-sm text-content-secondary">
        {bio?.trim() || "No bio yet."}
      </p>
      </div>

      <div className="mt-6 grid grid-cols-3 text-center">
        <div>
          <p className="text-base font-semibold text-content-primary">
            {followingCount}
          </p>
          <p className="text-xs text-content-secondary">Following</p>
        </div>
        <div>
          <p className="text-base font-semibold text-content-primary">
            {followersCount}
          </p>
          <p className="text-xs text-content-secondary">Followers</p>
        </div>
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
        <span>Joined {joinedDate}</span>
      </p>
    </article>
  );
}
