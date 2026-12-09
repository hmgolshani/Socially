import { FileTextIcon, RotateCwIcon, TriangleAlertIcon } from "lucide-react";
import { Link } from "react-router";
import PostCard from "@/components/cards/PostCard.tsx";
import UserProfileTabs from "@/components/cards/UserProfileTabs.tsx";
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
import { useUserLikes } from "@/hooks/users/useUserLikes.ts";
import { useUserPosts } from "@/hooks/users/useUserPosts.ts";
import type { Post } from "@/types/post.ts";

type UserProfilePostsTabsProps = {
  userId: string;
  isOwnProfile?: boolean;
};

type PostListProps = {
  posts: Post[] | undefined;
  isPending: boolean;
  isError: boolean;
  isFetching: boolean;
  isPaused: boolean;
  onRetry: () => void;
  contentLabel: string;
  emptyTitle: string;
  emptyDescription: string;
};

const emptyStateClassName =
  "min-h-56 rounded-xl border border-layout-border bg-layout-card p-8";

function PostList({
  posts,
  isPending,
  isError,
  isFetching,
  isPaused,
  onRetry,
  contentLabel,
  emptyTitle,
  emptyDescription,
}: PostListProps) {
  if (isPaused && !posts) {
    return (
      <Empty className={emptyStateClassName}>
        <EmptyHeader>
          <EmptyTitle>You are offline</EmptyTitle>
          <EmptyDescription>
            Check your connection, then try loading {contentLabel} again.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button variant="outline" disabled={isFetching} onClick={onRetry}>
            <RotateCwIcon />
            Try again
          </Button>
        </EmptyContent>
      </Empty>
    );
  }

  if (isPending) {
    return (
      <>
        <PostSkeleton />
        <PostSkeleton />
      </>
    );
  }

  if (isError && !posts) {
    return (
      <Empty className={emptyStateClassName}>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <TriangleAlertIcon />
          </EmptyMedia>
          <EmptyTitle>Couldn't load {contentLabel}</EmptyTitle>
          <EmptyDescription>
            Check your connection and try loading {contentLabel} again.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button variant="outline" disabled={isFetching} onClick={onRetry}>
            <RotateCwIcon />
            Try again
          </Button>
        </EmptyContent>
      </Empty>
    );
  }

  if (!posts?.length) {
    return (
      <Empty className={emptyStateClassName}>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <FileTextIcon />
          </EmptyMedia>
          <EmptyTitle>{emptyTitle}</EmptyTitle>
          <EmptyDescription>{emptyDescription}</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button
            nativeButton={false}
            render={<Link to="/" />}
            variant="outline"
          >
            Go to home
          </Button>
        </EmptyContent>
      </Empty>
    );
  }

  return (
    <>
      {isError && (
        <div role="alert" className="flex items-center justify-between gap-3">
          <p className="text-sm text-content-secondary">
            Could not refresh {contentLabel}. Showing the saved data.
          </p>
          <Button variant="outline" disabled={isFetching} onClick={onRetry}>
            <RotateCwIcon />
            Try again
          </Button>
        </div>
      )}
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </>
  );
}

export default function UserProfilePostsTabs({
  userId,
  isOwnProfile = false,
}: UserProfilePostsTabsProps) {
  const postsQuery = useUserPosts<Post>(userId);
  const likesQuery = useUserLikes<Post>(userId);

  const postsContent = (
    <PostList
      posts={postsQuery.data?.data}
      isPending={postsQuery.isPending}
      isError={postsQuery.isError}
      isFetching={postsQuery.isFetching}
      isPaused={postsQuery.isPaused}
      onRetry={() => void postsQuery.refetch()}
      contentLabel="posts"
      emptyTitle="No posts yet"
      emptyDescription={
        isOwnProfile
          ? "Share your first post and it will appear here."
          : "This user hasn't shared any posts yet."
      }
    />
  );

  const likesContent = (
    <PostList
      posts={likesQuery.data?.data}
      isPending={likesQuery.isPending}
      isError={likesQuery.isError}
      isFetching={likesQuery.isFetching}
      isPaused={likesQuery.isPaused}
      onRetry={() => void likesQuery.refetch()}
      contentLabel="liked posts"
      emptyTitle="No liked posts yet"
      emptyDescription="Posts this user likes will appear here."
    />
  );

  return (
    <UserProfileTabs postsContent={postsContent} likesContent={likesContent} />
  );
}
