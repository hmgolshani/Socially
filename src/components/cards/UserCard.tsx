import { useState } from "react";
import UserAvatar from "@/components/shared/UserAvatar.tsx";
import FollowButton from "@/components/shared/FollowButton.tsx";
import UserLink from "@/components/shared/UserLink.tsx";

export type RecommendedUser = {
  id: string;
  username: string;
  name?: string;
  image?: string | null;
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
      <div className="w-24 shrink-0">
        <FollowButton
          userId={user.id}
          isFollowing={isFollowing}
          onFollowChange={setIsFollowing}
        />
      </div>
    </div>
  );
};

export default UserCard;
