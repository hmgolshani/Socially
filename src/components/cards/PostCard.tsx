import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  CheckIcon,
  HeartIcon,
  ImageIcon,
  MessageCircleIcon,
  PencilIcon,
  SendIcon,
  Trash2Icon,
} from "lucide-react";
import toast from "react-hot-toast";
import UserAvatar from "@/components/shared/UserAvatar.tsx";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner.tsx";
import { Textarea } from "@/components/ui/textarea";
import CharacterCount from "@/components/shared/CharacterCount.tsx";
import LinkifiedText from "@/components/shared/LinkifiedText.tsx";
import ImagePreviewModal from "@/components/modals/ImagePreviewModal.tsx";
import DeletePostModal from "@/components/modals/DeletePostModal.tsx";
import UserLink from "@/components/shared/UserLink.tsx";
import { useSession } from "@/hooks/auth/useSession.ts";
import { useCreateComment } from "@/hooks/post/useCreateComment.ts";
import { useDeleteComment } from "@/hooks/post/useDeleteComment.ts";
import { useDeletePost } from "@/hooks/post/useDeletePost.ts";
import { useToggleLike } from "@/hooks/post/useToggleLike.ts";
import { useUpdateComment } from "@/hooks/post/useUpdateComment.ts";
import { useUpdatePost } from "@/hooks/post/useUpdatePost.ts";
import { useUploadImage } from "@/hooks/upload/useUploadImage.ts";
import {
  MAX_COMMENT_LENGTH,
  MAX_IMAGE_SIZE_MB,
  MAX_POST_LENGTH,
  MIN_CONTENT_LENGTH,
} from "@/lib/constants.ts";
import { formatFullDate, formatTimeAgo } from "@/lib/date.ts";
import { getErrorMessage } from "@/lib/error.ts";
import { getImageUrl } from "@/lib/image.ts";
import { getUsername } from "@/lib/user.ts";
import { cn } from "@/lib/utils.ts";
import type { AuthUser } from "@/types/auth.ts";
import type { Comment, Post, PostAuthor } from "@/types/post.ts";

type PostCardProps = {
  post: Post;
  defaultShowComments?: boolean;
};

const AuthorAvatar = ({ user }: { user: PostAuthor }) => {
  const username = getUsername(user.email);

  return (
    <UserLink username={username} className="shrink-0 self-start rounded-full">
      <UserAvatar
        name={user.name}
        username={username}
        src={getImageUrl(user.image)}
      />
    </UserLink>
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
        <UserLink
          username={username}
          className="truncate font-semibold text-content-primary hover:underline"
        >
          {user.name}
        </UserLink>
        <UserLink
          username={username}
          className="hidden truncate text-xs text-content-secondary hover:underline sm:inline"
        >
          @{username}
        </UserLink>
        <span className="hidden text-xs text-content-secondary sm:inline">
          •
        </span>
        <time
          dateTime={createdAt}
          title={formatFullDate(createdAt)}
          className="shrink-0 text-xs text-content-secondary"
        >
          {formatTimeAgo(createdAt)}
        </time>
      </div>
      <UserLink
        username={username}
        className="block truncate text-xs text-content-secondary hover:underline sm:hidden"
      >
        @{username}
      </UserLink>
    </div>
  );
};

const actionClassName =
  "min-w-14 justify-start gap-2 px-2 tabular-nums transition-none active:not-aria-[haspopup]:translate-y-0";

const iconButtonClassName =
  "shrink-0 text-content-secondary transition-none active:not-aria-[haspopup]:translate-y-0";

const deleteButtonClassName =
  "hover:bg-destructive/10 hover:text-destructive dark:hover:bg-destructive/20";

type OwnerActionsProps = {
  label: string;
  onEdit: () => void;
  onDelete: () => void;
};

const OwnerActions = ({ label, onEdit, onDelete }: OwnerActionsProps) => {
  return (
    <div className="flex shrink-0 gap-1">
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label={`Edit ${label}`}
        onClick={onEdit}
        className={cn(iconButtonClassName, "hover:text-content-primary")}
      >
        <PencilIcon />
      </Button>
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label={`Delete ${label}`}
        onClick={onDelete}
        className={cn(iconButtonClassName, deleteButtonClassName)}
      >
        <Trash2Icon />
      </Button>
    </div>
  );
};

type EditContentFormProps = {
  initialValue: string;
  max: number;
  isPending: boolean;
  onCancel: () => void;
  onSave: (content: string) => void;
  children?: React.ReactNode;
};

const EditContentForm = ({
  initialValue,
  max,
  isPending,
  onCancel,
  onSave,
  children,
}: EditContentFormProps) => {
  const [value, setValue] = useState(initialValue);

  const length = value.trim().length;
  const isInvalid = length < MIN_CONTENT_LENGTH || length > max;

  return (
    <div className="mt-2 flex flex-col gap-3">
      <Textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        aria-label="Edit text"
        autoFocus
        disabled={isPending}
        className="min-h-20 resize-none rounded-sm border-layout-border bg-transparent text-content-primary placeholder:text-content-secondary dark:bg-transparent"
      />

      {children}

      <div className="flex flex-wrap items-center justify-end gap-2">
        <CharacterCount length={length} max={max} className="mr-auto" />
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="lg"
            disabled={isPending}
            onClick={onCancel}
            className="px-3 transition-none active:not-aria-[haspopup]:translate-y-0"
          >
            Cancel
          </Button>
          <Button
            size="lg"
            disabled={isInvalid || isPending}
            onClick={() => onSave(value.trim())}
            className="px-3 transition-none hover:bg-button-primary-hover active:not-aria-[haspopup]:translate-y-0"
          >
            {isPending ? <Spinner /> : <CheckIcon />}
            Save
          </Button>
        </div>
      </div>
    </div>
  );
};

type CommentItemProps = {
  comment: Comment;
  postId: string;
  currentUser?: AuthUser;
};

const CommentItem = ({ comment, postId, currentUser }: CommentItemProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const updateComment = useUpdateComment();
  const deleteComment = useDeleteComment();

  const isOwner = currentUser?.email === comment.author.email;

  const handleSave = (content: string) => {
    updateComment.mutate(
      { postId, commentId: comment.id, content },
      {
        onSuccess: () => {
          setIsEditing(false);
          toast.success("Comment updated");
        },
        onError: (error) => {
          toast.error(getErrorMessage(error, "Couldn't update the comment."));
        },
      },
    );
  };

  const handleDelete = () => {
    setIsDeleteOpen(false);
    deleteComment.mutate(
      { postId, commentId: comment.id },
      {
        onSuccess: () => toast.success("Comment deleted"),
        onError: (error) => {
          toast.error(getErrorMessage(error, "Couldn't delete the comment."));
        },
      },
    );
  };

  return (
    <div className="flex gap-3 sm:gap-4">
      <AuthorAvatar user={comment.author} />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <AuthorInfo user={comment.author} createdAt={comment.createdAt} />
          {isOwner && !isEditing && (
            <OwnerActions
              label="comment"
              onEdit={() => setIsEditing(true)}
              onDelete={() => setIsDeleteOpen(true)}
            />
          )}
        </div>

        {isEditing ? (
          <EditContentForm
            initialValue={comment.content}
            max={MAX_COMMENT_LENGTH}
            isPending={updateComment.isPending}
            onCancel={() => setIsEditing(false)}
            onSave={handleSave}
          />
        ) : (
          <p
            dir="auto"
            className="mt-1 text-sm break-words whitespace-pre-wrap text-content-primary"
          >
            <LinkifiedText text={comment.content} />
          </p>
        )}
      </div>

      {isOwner && (
        <DeletePostModal
          open={isDeleteOpen}
          onOpenChange={setIsDeleteOpen}
          onConfirm={handleDelete}
          title="Delete this comment?"
        />
      )}
    </div>
  );
};

const PostCard = ({ post, defaultShowComments = false }: PostCardProps) => {
  const [showComments, setShowComments] = useState(defaultShowComments);
  const [comment, setComment] = useState("");
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [newImage, setNewImage] = useState<File>();
  const [newImagePreview, setNewImagePreview] = useState<string>();
  const [isExpanded, setIsExpanded] = useState(false);
  const [isClamped, setIsClamped] = useState(false);
  const [showHeart, setShowHeart] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLParagraphElement>(null);
  const heartTimeout = useRef<number>(undefined);

  const navigate = useNavigate();
  const { data: session } = useSession();
  const currentUser = session?.data?.user;

  useEffect(() => {
    if (currentUser || !showComments) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (!cardRef.current?.contains(e.target as Node)) {
        setShowComments(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [currentUser, showComments]);

  useLayoutEffect(() => {
    const element = contentRef.current;
    if (!element || isExpanded) return;

    const observer = new ResizeObserver(() => {
      setIsClamped(element.scrollHeight > element.clientHeight);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [post.content, isEditing, isExpanded]);

  const toggleLike = useToggleLike();
  const deletePost = useDeletePost();
  const createComment = useCreateComment();
  const updatePost = useUpdatePost();
  const uploadImage = useUploadImage();
  const isSaving = updatePost.isPending || uploadImage.isPending;

  const isOwner = currentUser?.id === post.authorId;
  const isLiked =
    !!currentUser && post.likes.some((like) => like.userId === currentUser.id);
  const commentLength = comment.trim().length;
  const isCommentInvalid =
    commentLength < MIN_CONTENT_LENGTH || commentLength > MAX_COMMENT_LENGTH;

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

  const handleDoubleClickLike = () => {
    if (!currentUser || isOwner) return;

    window.getSelection()?.removeAllRanges();
    window.clearTimeout(heartTimeout.current);
    setShowHeart(true);
    heartTimeout.current = window.setTimeout(() => setShowHeart(false), 600);

    if (!isLiked) handleLike();
  };

  const handleContentDoubleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    handleDoubleClickLike();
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

  const clearNewImage = () => {
    if (newImagePreview) URL.revokeObjectURL(newImagePreview);
    setNewImage(undefined);
    setNewImagePreview(undefined);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please choose an image file.");
      return;
    }

    if (file.size > MAX_IMAGE_SIZE_MB * 1024 * 1024) {
      toast.error(`Image must be smaller than ${MAX_IMAGE_SIZE_MB} MB.`);
      return;
    }

    if (newImagePreview) URL.revokeObjectURL(newImagePreview);
    setNewImage(file);
    setNewImagePreview(URL.createObjectURL(file));
  };

  const handleCancelEdit = () => {
    clearNewImage();
    setIsEditing(false);
  };

  const handleSave = async (content: string) => {
    try {
      const image = newImage
        ? await uploadImage.mutateAsync(newImage)
        : undefined;
      await updatePost.mutateAsync({ postId: post.id, content, image });
      clearNewImage();
      setIsEditing(false);
      toast.success("Post updated");
    } catch (error) {
      toast.error(getErrorMessage(error, "Couldn't update the post."));
    }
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
    <div
      ref={cardRef}
      className="rounded-xl border border-layout-border bg-layout-card p-4 sm:p-6"
    >
      <div className="flex gap-3 sm:gap-4">
        <AuthorAvatar user={post.author} />

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <AuthorInfo user={post.author} createdAt={post.createdAt} />

            {isOwner && !isEditing && (
              <OwnerActions
                label="post"
                onEdit={() => setIsEditing(true)}
                onDelete={() => setIsDeleteOpen(true)}
              />
            )}
          </div>

          {isEditing ? (
            <EditContentForm
              initialValue={post.content}
              max={MAX_POST_LENGTH}
              isPending={isSaving}
              onCancel={handleCancelEdit}
              onSave={handleSave}
            >
              <div className="flex items-end gap-2">
                {(newImagePreview || post.image) && (
                  <img
                    src={newImagePreview ?? getImageUrl(post.image)}
                    alt="Post image"
                    className="max-h-40 rounded-xl border border-layout-border object-cover"
                  />
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={post.image ? "Change image" : "Add image"}
                  disabled={isSaving}
                  onClick={() => fileInputRef.current?.click()}
                  className="text-content-secondary hover:text-content-primary"
                >
                  <ImageIcon />
                </Button>
              </div>
            </EditContentForm>
          ) : (
            <div className="relative" onDoubleClick={handleContentDoubleClick}>
              {post.content && (
                <>
                  <p
                    ref={contentRef}
                    dir="auto"
                    className={cn(
                      "mt-1 text-sm break-words whitespace-pre-wrap text-content-primary",
                      !isExpanded && "line-clamp-5",
                    )}
                  >
                    <LinkifiedText text={post.content} />
                  </p>
                  {(isClamped || isExpanded) && (
                    <button
                      type="button"
                      onClick={() => setIsExpanded((prev) => !prev)}
                      className="mt-1 text-sm font-medium text-content-secondary hover:underline"
                    >
                      {isExpanded ? "Show less" : "Show more"}
                    </button>
                  )}
                </>
              )}

              {post.image && (
                <div className="mt-3 w-full sm:w-fit">
                  <ImagePreviewModal
                    src={getImageUrl(post.image)}
                    alt={`Image posted by ${post.author.name}`}
                    onDoubleClick={handleDoubleClickLike}
                    className="aspect-square w-full rounded-xl border border-layout-border object-cover sm:size-80"
                  />
                </div>
              )}

              <HeartIcon
                aria-hidden
                className={cn(
                  "pointer-events-none absolute top-1/2 left-1/2 size-16 -translate-x-1/2 -translate-y-1/2 fill-content-red text-content-red opacity-0 transition-opacity duration-300 motion-reduce:transition-none",
                  showHeart && "opacity-100",
                )}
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
              <CommentItem
                key={item.id}
                comment={item}
                postId={post.id}
                currentUser={currentUser}
              />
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
                  <CharacterCount
                    length={commentLength}
                    max={MAX_COMMENT_LENGTH}
                    className="mr-auto"
                  />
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
                      disabled={isCommentInvalid || createComment.isPending}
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
