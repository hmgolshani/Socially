import { Link, useParams } from "react-router";
import { isAxiosError } from "axios";
import OwnProfile from "@/components/cards/OwnProfile";
import UserProfileCard from "@/components/cards/UserProfileCard";
import UserProfilePostsTabs from "@/components/cards/UserProfilePostsTabs.tsx";
import FollowButton from "@/components/cards/FollowButton";
import UserProfileSkeleton from "@/components/skeletons/UserProfileSkeleton";
import { Button } from "@/components/ui/button";
import { useUserProfile } from "@/hooks/users/useUserProfile";
import { useSession } from "@/hooks/auth/useSession";

function PublicProfile({ username }: { username: string }) {
  const { data: session } = useSession();
  const query = useUserProfile(username);

  if (query.isPaused && !query.data) {
    return <p role="status">You are offline. Please check your connection.</p>;
  }
  if (query.isPending) return <UserProfileSkeleton />;

  if (!query.data) {
    const notFound =
      isAxiosError(query.error) && query.error.response?.status === 404;
    return (
      <div role="alert" className="flex flex-col items-start gap-3">
        <p>
          {notFound ? "Profile not found." : "Could not load this profile."}
        </p>
        {notFound ? (
          <Button nativeButton={false} render={<Link to="/" />}>
            Back to home
          </Button>
        ) : (
          <Button
            disabled={query.isFetching}
            onClick={() => void query.refetch()}
          >
            {query.isFetching ? "Retrying..." : "Try again"}
          </Button>
        )}
      </div>
    );
  }

  const user = query.data.data;
  if (session?.data.user.id === user.id) return <OwnProfile key={user.id} />;

  const isFollowing = user.followers.some(
    (follower) => follower.followerId === session?.data.user.id,
  );
  const joinedDate = new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  }).format(new Date(user.createdAt));

  return (
    <div className="flex flex-col gap-6">
      {(query.isError || query.isPaused) && (
        <div role="alert" className="flex flex-col items-start gap-3">
          <p>Could not refresh follow status. Please check your connection.</p>
          <Button
            disabled={query.isFetching}
            onClick={() => void query.refetch()}
          >
            Try again
          </Button>
        </div>
      )}
      <UserProfileCard
        userId={user.id}
        displayName={user.name}
        username={username}
        avatarUrl={user.image}
        followingCount={user._count.followings}
        followersCount={user._count.followers}
        postsCount={user._count.posts}
        joinedDate={joinedDate}
        buttonText={isFollowing ? "Unfollow" : "Follow"}
        action={
          <FollowButton
            userId={user.id}
            isFollowing={isFollowing}
            isRefreshing={query.isFetching}
            isStatusUnavailable={query.isError || query.isPaused}
          />
        }
      />
      {user.bio && (
        <p className="whitespace-pre-wrap text-content-primary">{user.bio}</p>
      )}
      <UserProfilePostsTabs userId={user.id} />
    </div>
  );
}

export default function ProfilePage() {
  const { username } = useParams();
  return username ? (
    <PublicProfile key={username} username={username} />
  ) : (
    <OwnProfile />
  );
}
