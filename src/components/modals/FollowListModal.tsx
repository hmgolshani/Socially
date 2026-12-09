import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import UserAvatar from "@/components/shared/UserAvatar.tsx";
import FollowListSkeleton from "@/components/skeletons/FollowListSkeleton";
import type { FollowUser } from "@/types/users.ts";
import type { FollowListType } from "@/hooks/users/useFollowList";
import UserLink from "@/components/shared/UserLink.tsx";
import { getUsername } from "@/lib/user.ts";

import FollowButton from "@/components/shared/FollowButton";
import { useSession } from "@/hooks/auth/useSession";
import { useFollowList } from "@/hooks/users/useFollowList";

type FollowListModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  type: FollowListType;
  users: FollowUser[];
  isPending: boolean;
  isError: boolean;
  isFetching: boolean;
  isPaused: boolean;
  onRetry: () => void;
};

const FollowListModal = ({
  open,
  onOpenChange,
  type,
  users,
  isPending,
  isError,
  isFetching,
  isPaused,
  onRetry,
}: FollowListModalProps) => {
  const { data: session } = useSession();
  const viewerId = session?.data.user.id;

  const followingQuery = useFollowList(viewerId ?? "", "following", open);

  const followingIds = new Set(
    followingQuery.data?.map((user) => user.id) ?? [],
  );
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-4 rounded-xl border border-layout-border bg-layout-card p-6 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-content-primary">
            {type === "followers" ? "Followers" : "Following"}
          </DialogTitle>
        </DialogHeader>

        <div className="max-h-[400px] overflow-y-auto follow-list-scroll">
          {isPaused ? (
            <p
              role="status"
              className="py-8 text-center text-sm text-content-secondary"
            >
              You are offline. Please check your connection.
            </p>
          ) : isPending ? (
            <FollowListSkeleton />
          ) : isError ? (
            <div role="alert" className="flex flex-col items-center gap-3 py-8">
              <p className="text-sm text-content-secondary">
                Could not load {type}.
              </p>

              <Button
                variant="secondary"
                onClick={onRetry}
                disabled={isFetching}
              >
                {isFetching ? "Retrying..." : "Try again"}
              </Button>
            </div>
          ) : users.length === 0 ? (
            <p className="py-8 text-center text-sm text-content-secondary">
              {type === "followers"
                ? "No followers yet."
                : "Not following anyone yet."}
            </p>
          ) : (
            <div className="flex flex-col gap-2">
              {users.map((user) => (
                <div
                  key={user.id}
                  className="flex items-center justify-between gap-3 rounded-lg p-2"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <UserLink
                      username={getUsername(user.email)}
                      className="shrink-0 rounded-full transition-all hover:ring-2 hover:ring-content-secondary"
                    >
                      <span onClick={() => onOpenChange(false)}>
                        <UserAvatar
                          name={user.name}
                          username={getUsername(user.email)}
                          src={user.image}
                          size="md"
                        />
                      </span>
                    </UserLink>

                    <UserLink
                      username={getUsername(user.email)}
                      className="truncate text-sm font-medium text-content-primary hover:underline"
                    >
                      <span onClick={() => onOpenChange(false)}>
                        {user.name}
                      </span>
                    </UserLink>
                  </div>

                  {viewerId && viewerId !== user.id && (
                    <div className="w-24 shrink-0">
                      <FollowButton
                        userId={user.id}
                        isFollowing={followingIds.has(user.id)}
                        isRefreshing={followingQuery.isFetching}
                        isStatusUnavailable={
                          followingQuery.isPending ||
                          followingQuery.isError ||
                          followingQuery.isPaused
                        }
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default FollowListModal;
