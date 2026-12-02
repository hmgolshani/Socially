import { useState } from "react";
import UserAvatar from "@/components/ui/UserAvatar.tsx";
import FollowButton from "@/components/cards/FollowButton.tsx";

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
        <UserAvatar name={user.name} src={user.image} username={user.username} />
        <div className="flex min-w-0 flex-col">
          {user.name && (
            <span className="truncate text-xs text-content-primary">
              {user.name}
            </span>
          )}

          <span className="text-xs text-content-secondary">{`@${user.username}`}</span>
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
