import UserAvatar from "@/components/ui/UserAvatar.tsx";
import { Separator } from "@/components/ui/separator";
import { MapPinIcon, LinkIcon } from "lucide-react";
import { getWebsiteHref } from "@/lib/user.ts";

type ProfileUser = {
  name: string;
  username: string;
  image?: string | null;
  followers?: number;
  following?: number;
  location?: string | null;
  website?: string | null;
};

type SideProfileCardProps = {
  user: ProfileUser;
  isLoading?: boolean;
};

const SideProfileCard = ({ user, isLoading = false }: SideProfileCardProps) => {
  const websiteUrl = user.website ? getWebsiteHref(user.website) : undefined;

  return (
    <div className="rounded-xl border border-layout-border bg-layout-card p-6">
      <UserAvatar
        name={user.name}
        username={user.username}
        src={user.image}
        size="lg"
        className="mx-auto size-16 text-2xl"
      />

      <div className="mt-3 flex flex-col items-center gap-1 text-center">
        <p className="text-sm font-semibold text-content-primary">
          {user.name}
        </p>

        <p className="text-xs text-content-secondary">
          @{user.username.replace(/^@/, "")}
        </p>
      </div>
      <Separator className="my-4 bg-layout-border" />

      <div className="flex justify-between text-center">
        <div className="flex flex-col gap-1">
          <span className="text-sm font-semibold text-content-primary">
            {user.following ?? "—"}
          </span>

          <span className="text-xs text-content-secondary">Following</span>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-sm font-semibold text-content-primary">
            {user.followers ?? "—"}
          </span>

          <span className="text-xs text-content-secondary">Followers</span>
        </div>
      </div>

      <Separator className="my-4 bg-layout-border" />
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2 text-sm text-content-secondary">
          <MapPinIcon className="size-4 shrink-0" />
          <span className="truncate">
            {isLoading ? "Loading..." : user.location || "No location"}
          </span>
        </div>

        <div className="flex items-center gap-2 text-sm text-content-secondary">
          <LinkIcon className="size-4 shrink-0" />
          {user.website && !isLoading && websiteUrl ? (
            <a
              className="truncate underline-offset-4 hover:underline"
              href={websiteUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              {user.website}
            </a>
          ) : user.website && !isLoading ? (
            <span className="truncate">{user.website}</span>
          ) : (
            <span className="truncate">
              {isLoading ? "Loading..." : "No website"}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default SideProfileCard;
