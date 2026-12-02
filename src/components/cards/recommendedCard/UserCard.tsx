import { Button } from "@/components/ui/button.tsx";
import { useState } from "react";
import UserAvatar from "@/components/ui/UserAvatar.tsx";
import UserLink from "@/components/shared/UserLink.tsx";

export type RecommendedUser = {
  username: string;
  name?: string;
  image?: string;
  followers: number;
};

type UserCardProps = {
  user: RecommendedUser;
};

const UserCard = ({ user }: UserCardProps) => {
  const [isFollowing, setIsFollowing] = useState(false);

  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-2">
        <UserLink username={user.username} className="shrink-0 rounded-full">
          <UserAvatar
            name={user.name}
            src={user.image}
            username={user.username}
          />
        </UserLink>
        <div className="flex min-w-0 flex-col">
          {user.name && (
            <UserLink
              username={user.username}
              className="truncate text-xs text-content-primary hover:underline"
            >
              {user.name}
            </UserLink>
          )}
          <UserLink
            username={user.username}
            className=" truncate text-xs text-content-secondary hover:underline"
          >
            {`@${user.username}`}
          </UserLink>
          <span className="text-xs text-content-secondary">
            {`${user.followers} followers`}
          </span>
        </div>
      </div>
      <Button
        variant="secondary"
        onClick={() => setIsFollowing((prev) => !prev)}
      >
        {isFollowing ? "Following" : "Follow"}
      </Button>
    </div>
  );
};

export default UserCard;
