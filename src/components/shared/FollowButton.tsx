import { useRef } from "react";
import { useIsMutating } from "@tanstack/react-query";
import { Link } from "react-router";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { useSession } from "@/hooks/auth/useSession";
import { useToggleFollowUser } from "@/hooks/users/useToggleFollowUser";

type FollowButtonProps = {
  userId: string;
  isFollowing: boolean;
  onFollowChange?: (isFollowing: boolean) => void;
  isRefreshing?: boolean;
  isStatusUnavailable?: boolean;
};

export default function FollowButton({
  userId,
  isFollowing,
  onFollowChange,
  isRefreshing = false,
  isStatusUnavailable = false,
}: FollowButtonProps) {
  const { data: session } = useSession();
  const viewerId = session?.data.user.id;
  const mutation = useToggleFollowUser(userId, viewerId);
  const pendingCount = useIsMutating({
    mutationKey: ["users", "follow", viewerId, userId],
  });
  const clickLocked = useRef(false);

  if (!viewerId) {
    return (
      <Button
        nativeButton={false}
        render={<Link to="/login" />}
        className="w-full"
      >
        Sign in to follow
      </Button>
    );
  }
  if (viewerId === userId) return null;

  const disabled = pendingCount > 0 || isRefreshing || isStatusUnavailable;
  const handleClick = async () => {
    if (clickLocked.current || disabled) return;
    clickLocked.current = true;
    try {
      const result = await mutation.mutateAsync();
      onFollowChange?.(!isFollowing);
      toast.success(result.message);
    } catch {
      toast.error(
        "Could not confirm the change. Check your connection and refresh the profile.",
      );
    } finally {
      clickLocked.current = false;
    }
  };

  return (
    <Button
      type="button"
      className="w-full"
      aria-pressed={isFollowing}
      disabled={disabled}
      onClick={() => void handleClick()}
    >
      {pendingCount > 0 ? "Updating..." : isFollowing ? "Unfollow" : "Follow"}
    </Button>
  );
}
