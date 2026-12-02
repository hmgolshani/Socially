import { RotateCwIcon, TriangleAlertIcon } from "lucide-react";
import UserCard, { type RecommendedUser } from "@/components/cards/recommendedCard/UserCard.tsx";
import UserCardSkeleton from "@/components/skeletons/UserCardSkeleton.tsx";
import { Button } from "@/components/ui/button.tsx";
import { useRecommendedUsers } from "@/hooks/users/useRecommendedUsers.ts";
import { getUsername } from "@/lib/user.ts";

const RecommendedUserCard = () => {
  const query = useRecommendedUsers();
  const recommendedUsers: RecommendedUser[] = (query.data?.data ?? []).map(
    (user) => ({
      id: user.id,
      username: getUsername(user.email),
      name: user.name,
      image: user.image,
      followers: user._count.followers,
    }),
  );

  return (
    <div className="rounded-xl border border-layout-border bg-layout-card p-6">
      <h3 className="pb-3 font-semibold text-content-primary">Who to Follow</h3>
      <div className="flex flex-col gap-2.5">
        {query.isPaused && !query.data ? (
          <div role="status" className="flex flex-col items-start gap-3">
            <p className="text-sm text-content-secondary">
              You are offline. Check your connection and try again.
            </p>
            <Button
              variant="outline"
              size="sm"
              disabled={query.isFetching}
              onClick={() => void query.refetch()}
            >
              <RotateCwIcon />
              Try again
            </Button>
          </div>
        ) : query.isPending ? (
          Array.from({ length: 3 }, (_, index) => (
            <UserCardSkeleton key={index} />
          ))
        ) : query.isError && !query.data ? (
          <div role="alert" className="flex flex-col items-start gap-3">
            <p className="flex items-center gap-2 text-sm text-content-secondary">
              <TriangleAlertIcon aria-hidden="true" className="size-4" />
              Couldn't load recommended users.
            </p>
            <Button
              variant="outline"
              size="sm"
              disabled={query.isFetching}
              onClick={() => void query.refetch()}
            >
              <RotateCwIcon />
              Try again
            </Button>
          </div>
        ) : recommendedUsers.length ? (
          <>
            {query.isError && (
              <p role="alert" className="text-xs text-content-secondary">
                Could not refresh recommendations.
              </p>
            )}
            {recommendedUsers.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </>
        ) : (
          <p className="text-sm text-content-secondary">
            No recommendations available right now.
          </p>
        )}
      </div>
    </div>
  );
};

export default RecommendedUserCard;
