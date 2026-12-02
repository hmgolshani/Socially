import { useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  HeartIcon,
  MessageCircleIcon,
  SendIcon,
  Trash2Icon,
} from "lucide-react";
import toast from "react-hot-toast";
import UserAvatar from "@/components/ui/UserAvatar.tsx";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner.tsx";
import { Textarea } from "@/components/ui/textarea";
import ImagePreviewModal from "@/components/modals/ImagePreviewModal.tsx";
import DeletePostModal from "@/components/modals/DeletePostModal.tsx";
import { useSession } from "@/hooks/auth/useSession.ts";
import { useCreateComment } from "@/hooks/post/useCreateComment.ts";
import { useDeletePost } from "@/hooks/post/useDeletePost.ts";
import { useToggleLike } from "@/hooks/post/useToggleLike.ts";
import { MIN_CONTENT_LENGTH } from "@/lib/constants.ts";
import { formatTimeAgo } from "@/lib/date.ts";
import { getErrorMessage } from "@/lib/error.ts";
import { getImageUrl } from "@/lib/image.ts";
import { getUsername } from "@/lib/user.ts";
import { cn } from "@/lib/utils.ts";
import type { Comment, Post, PostAuthor } from "@/types/post.ts";

type PostCardProps = {
  post: Post;
};

const AuthorAvatar = ({ user }: { user: PostAuthor }) => {
  return (
    <UserAvatar
      name={user.name}
      username={getUsername(user.email)}
      src={getImageUrl(user.image)}
    />
  );
};

const AuthorInfo = ({
  user,
  createdAt,
}: {
  user: PostAuthor;
  createdAt: string;
}) => {
  const username = getUsername(user.email);

  return (
    <div className="min-w-0">
      <div className="flex items-center gap-2">
        <span className="truncate font-semibold text-content-primary">
          {user.name}
        </span>
        <span className="hidden truncate text-xs text-content-secondary sm:inline">
          @{username}
        </span>
        <span className="hidden text-xs text-content-secondary sm:inline">
          •
        </span>
        <span className="shrink-0 text-xs text-content-secondary">
          {formatTimeAgo(createdAt)}
        </span>
      </div>
      <span className="block truncate text-xs text-content-secondary sm:hidden">
        @{username}
      </span>
    </div>
  );
};

const CommentItem = ({ comment }: { comment: Comment }) => {
  return (
    <div className="flex gap-3 sm:gap-4">
      <AuthorAvatar user={comment.author} />
      <div className="min-w-0 flex-1">
        <AuthorInfo user={comment.author} createdAt={comment.createdAt} />
        <p className="mt-1 text-sm break-words whitespace-pre-wrap text-content-primary">
          {comment.content}
        </p>
      </div>
    </div>
  );
};

const actionClassName =
  "min-w-14 justify-start gap-2 px-2 tabular-nums transition-none active:not-aria-[haspopup]:translate-y-0";

const PostCard = ({ post }: PostCardProps) => {
  const [showComments, setShowComments] = useState(false);
  const [comment, setComment] = useState("");
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const navigate = useNavigate();
  const { data: session } = useSession();
  const currentUser = session?.data?.user;

  const toggleLike = useToggleLike();
  const deletePost = useDeletePost();
  const createComment = useCreateComment();

  const isOwner = currentUser?.id === post.authorId;
  const isLiked =
    !!currentUser && post.likes.some((like) => like.userId === currentUser.id);
  const commentLength = comment.trim().length;
  const isCommentTooShort = commentLength < MIN_CONTENT_LENGTH;

  const handleLike = () => {
    if (!currentUser) {
      navigate("/login");
      return;
    }

    toggleLike.mutate(
      { postId: post.id, userId: currentUser.id },
      {
        onError: (error) => {
          toast.error(getErrorMessage(error, "Couldn't update the like."));
        },
      },
    );
  };

  const handleComment = () => {
    createComment.mutate(
      { postId: post.id, content: comment.trim() },
      {
        onSuccess: () => setComment(""),
        onError: (error) => {
          toast.error(getErrorMessage(error, "Couldn't send your comment."));
        },
      },
    );
  };

  const handleCancelComment = () => {
    setComment("");
    setShowComments(false);
  };

  const handleDelete = () => {
    setIsDeleteOpen(false);
    deletePost.mutate(post.id, {
      onSuccess: () => toast.success("Post deleted"),
      onError: (error) => {
        toast.error(getErrorMessage(error, "Couldn't delete the post."));
      },
    });
  };

  return (
    <div className="rounded-xl border border-layout-border bg-layout-card p-4 sm:p-6">
      <div className="flex gap-3 sm:gap-4">
        <AuthorAvatar user={post.author} />

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <AuthorInfo user={post.author} createdAt={post.createdAt} />

            {isOwner && (
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Delete post"
                onClick={() => setIsDeleteOpen(true)}
                className="shrink-0 text-content-secondary transition-none hover:bg-destructive/10 hover:text-destructive active:not-aria-[haspopup]:translate-y-0 dark:hover:bg-destructive/20"
              >
                <Trash2Icon />
              </Button>
            )}
          </div>

          {post.content && (
            <p className="mt-1 text-sm break-words whitespace-pre-wrap text-content-primary">
              {post.content}
            </p>
          )}

          {post.image && (
            <div className="mt-3 w-full sm:w-fit">
              <ImagePreviewModal
                src={getImageUrl(post.image)}
                alt={`Image posted by ${post.author.name}`}
                className="aspect-square w-full rounded-xl border border-layout-border object-cover sm:size-80"
              />
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 flex gap-4">
        <Button
          variant="ghost"
          aria-pressed={isLiked}
          disabled={isOwner}
          onClick={handleLike}
          className={cn(
            actionClassName,
            isLiked && "bg-muted text-content-red hover:text-content-red",
          )}
        >
          <HeartIcon className={cn(isLiked && "fill-content-red")} />
          {post._count.likes}
        </Button>

        <Button
          variant="ghost"
          aria-expanded={showComments}
          onClick={() => setShowComments((prev) => !prev)}
          className={cn(actionClassName, "aria-expanded:text-brand-main")}
        >
          <MessageCircleIcon
            className={cn(showComments && "fill-brand-main")}
          />
          {post._count.comments}
        </Button>
      </div>

      <div
        inert={!showComments}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
          showComments
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <Separator className="my-4 bg-layout-border" />

          <div className="flex flex-col gap-4">
            {post.comments.map((item) => (
              <CommentItem key={item.id} comment={item} />
            ))}

            {currentUser ? (
              <>
                <div className="flex gap-3 sm:gap-4">
                  <AuthorAvatar user={currentUser} />
                  <Textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Write a comment..."
                    aria-label="Write a comment"
                    disabled={createComment.isPending}
                    className="min-h-25 resize-none rounded-sm border-layout-border bg-transparent text-content-primary placeholder:text-content-secondary dark:bg-transparent"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2">
                  <span
                    className={cn(
                      "mr-auto text-xs whitespace-nowrap text-content-secondary tabular-nums",
                      commentLength > 0 &&
                        isCommentTooShort &&
                        "text-content-red",
                    )}
                  >
                    {commentLength > 0 && isCommentTooShort
                      ? `${commentLength} characters · min ${MIN_CONTENT_LENGTH}`
                      : `${commentLength} characters`}
                  </span>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={handleCancelComment}
                      className="px-3 transition-none active:not-aria-[haspopup]:translate-y-0"
                    >
                      Cancel
                    </Button>
                    <Button
                      size="lg"
                      disabled={isCommentTooShort || createComment.isPending}
                      onClick={handleComment}
                      className="px-3 transition-none hover:bg-button-primary-hover active:not-aria-[haspopup]:translate-y-0"
                    >
                      {createComment.isPending ? <Spinner /> : <SendIcon />}
                      Comment
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex items-center justify-between gap-3 rounded-lg border border-layout-border p-4">
                <p className="text-sm text-content-secondary">
                  Sign in to write a comment
                </p>
                <Button
                  size="sm"
                  nativeButton={false}
                  render={<Link to="/login" />}
                  className="px-3 transition-none hover:bg-button-primary-hover active:not-aria-[haspopup]:translate-y-0"
                >
                  Sign in
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {isOwner && (
        <DeletePostModal
          open={isDeleteOpen}
          onOpenChange={setIsDeleteOpen}
          onConfirm={handleDelete}
        />
      )}
    </div>
  );
};

export default PostCard;
