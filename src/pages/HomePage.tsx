import { FileTextIcon, RotateCwIcon, TriangleAlertIcon } from "lucide-react";
import AddPostCard from "@/components/cards/AddPostCard.tsx";
import PostCard from "@/components/cards/PostCard.tsx";
import PostSkeleton from "@/components/skeletons/PostSkeleton.tsx";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { useSession } from "@/hooks/auth/useSession.ts";
import { usePosts } from "@/hooks/post/usePosts.ts";
import { getImageUrl } from "@/lib/image.ts";
import { getUsername } from "@/lib/user.ts";

const emptyStateClassName =
  "min-h-56 rounded-xl border border-layout-border bg-layout-card p-8";

const HomePage = () => {
  const { data: session } = useSession();
  const { data: posts, isPending, isError, refetch, isRefetching } = usePosts();
  const currentUser = session?.data?.user;

  const renderPosts = () => {
    if (isPending) {
      return Array.from({ length: 3 }).map((_, index) => (
        <PostSkeleton key={index} />
      ));
    }

    if (isError) {
      return (
        <Empty className={emptyStateClassName}>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <TriangleAlertIcon />
            </EmptyMedia>
            <EmptyTitle>Couldn't load posts</EmptyTitle>
            <EmptyDescription>
              Check your connection and try again.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button
              variant="outline"
              disabled={isRefetching}
              onClick={() => refetch()}
            >
              <RotateCwIcon />
              Try again
            </Button>
          </EmptyContent>
        </Empty>
      );
    }

    if (posts.length === 0) {
      return (
        <Empty className={emptyStateClassName}>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <FileTextIcon />
            </EmptyMedia>
            <EmptyTitle>No posts yet</EmptyTitle>
            <EmptyDescription>
              Be the first one to share something.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      );
    }

    return posts.map((post) => <PostCard key={post.id} post={post} />);
  };

  return (
    <div className="flex flex-col gap-6">
      {currentUser && (
        <AddPostCard
          name={currentUser.name}
          username={getUsername(currentUser.email)}
          image={getImageUrl(currentUser.image)}
        />
      )}

      {renderPosts()}
    </div>
  );
};

export default HomePage;
