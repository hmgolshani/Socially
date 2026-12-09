import {
  FileTextIcon,
  HashIcon,
  RotateCwIcon,
  TriangleAlertIcon,
  XIcon,
} from "lucide-react";
import { useSearchParams } from "react-router";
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
import { getHashtags } from "@/lib/hashtag.ts";
import { getImageUrl } from "@/lib/image.ts";
import { getUsername } from "@/lib/user.ts";

const emptyStateClassName =
  "min-h-56 rounded-xl border border-layout-border bg-layout-card p-8";

const HomePage = () => {
  const { data: session } = useSession();
  const { data: posts, isPending, isError, refetch, isRefetching } = usePosts();
  const [searchParams, setSearchParams] = useSearchParams();
  const currentUser = session?.data?.user;
  const tag = searchParams.get("tag")?.trim().toLowerCase() ?? "";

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

    const hasTag = (text: string) => getHashtags(text).includes(tag);
    const visiblePosts = tag
      ? posts.filter(
          (post) =>
            hasTag(post.content) ||
            post.comments.some((item) => hasTag(item.content)),
        )
      : posts;

    if (visiblePosts.length === 0) {
      return (
        <Empty className={emptyStateClassName}>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <HashIcon />
            </EmptyMedia>
            <EmptyTitle className="break-all">No posts with #{tag}</EmptyTitle>
            <EmptyDescription>Try another hashtag.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      );
    }

    return visiblePosts.map((post) => (
      <PostCard
        key={`${post.id}-${tag}`}
        post={post}
        defaultShowComments={!!tag && !hasTag(post.content)}
      />
    ));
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

      {tag && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-layout-border bg-layout-card px-4 py-3">
          <p className="min-w-0 truncate text-content-secondary">
            Posts tagged{" "}
            <span className="font-medium text-brand-main">#{tag}</span>
          </p>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Clear hashtag filter"
            onClick={() => setSearchParams({})}
          >
            <XIcon />
          </Button>
        </div>
      )}

      {renderPosts()}
    </div>
  );
};

export default HomePage;
