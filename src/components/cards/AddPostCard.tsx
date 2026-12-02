import { useRef, useState } from "react";
import { ImageIcon, SendIcon, XIcon } from "lucide-react";
import toast from "react-hot-toast";
import ImagePreviewModal from "@/components/modals/ImagePreviewModal.tsx";
import UserAvatar from "@/components/ui/UserAvatar.tsx";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner.tsx";
import { Textarea } from "@/components/ui/textarea";
import { useCreatePost } from "@/hooks/post/useCreatePost.ts";
import { useUploadImage } from "@/hooks/upload/useUploadImage.ts";
import { MAX_IMAGE_SIZE_MB, MIN_CONTENT_LENGTH } from "@/lib/constants.ts";
import { getErrorMessage } from "@/lib/error.ts";
import { cn } from "@/lib/utils.ts";

type AddPostCardProps = {
  name: string;
  username?: string;
  image?: string;
};

const AddPostCard = ({ name, username, image }: AddPostCardProps) => {
  const [content, setContent] = useState("");
  const [imageFile, setImageFile] = useState<File>();
  const [imagePreview, setImagePreview] = useState<string>();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const createPost = useCreatePost();
  const uploadImage = useUploadImage();
  const isPending = createPost.isPending || uploadImage.isPending;

  const length = content.trim().length;
  const isTooShort = length < MIN_CONTENT_LENGTH;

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

    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleRemoveImage = () => {
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setImageFile(undefined);
    setImagePreview(undefined);
  };

  const handleSubmit = async () => {
    try {
      const imageId = imageFile
        ? await uploadImage.mutateAsync(imageFile)
        : undefined;
      await createPost.mutateAsync({ content: content.trim(), image: imageId });
      setContent("");
      handleRemoveImage();
      toast.success("Post published");
    } catch (error) {
      toast.error(getErrorMessage(error, "Couldn't publish your post."));
    }
  };

  return (
    <div
      aria-busy={isPending}
      className="relative rounded-xl border border-layout-border bg-layout-card p-4 sm:p-6"
    >
      {isPending && (
        <div className="absolute inset-0 z-10 flex items-center justify-center rounded-xl bg-layout-card/70">
          <Spinner className="size-6 text-content-primary" />
        </div>
      )}

      <div className="flex gap-3 sm:gap-4">
        <UserAvatar name={name} username={username} src={image} />

        <div className="min-w-0 flex-1">
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind?"
            aria-label="Write a post"
            disabled={isPending}
            className="min-h-25 resize-none rounded-none border-0 bg-transparent p-0 pt-1 text-content-primary shadow-none placeholder:text-content-secondary focus-visible:ring-0 disabled:bg-transparent dark:bg-transparent dark:disabled:bg-transparent"
          />

          {imagePreview && (
            <div className="relative mt-3 w-fit">
              <ImagePreviewModal
                src={imagePreview}
                alt="Selected image"
                className="max-h-80 rounded-xl border border-layout-border object-cover"
              />
              <Button
                variant="secondary"
                size="icon-sm"
                aria-label="Remove image"
                disabled={isPending}
                onClick={handleRemoveImage}
                className="absolute top-2 right-2 rounded-full"
              >
                <XIcon />
              </Button>
            </div>
          )}
        </div>
      </div>

      <Separator className="my-4 bg-layout-border" />

      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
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
            aria-label="Add image"
            disabled={isPending}
            onClick={() => fileInputRef.current?.click()}
            className="text-content-secondary hover:text-content-primary"
          >
            <ImageIcon />
          </Button>

          <span
            className={cn(
              "text-xs whitespace-nowrap text-content-secondary tabular-nums",
              length > 0 && isTooShort && "text-content-red",
            )}
          >
            {length > 0 && isTooShort
              ? `${length} characters · min ${MIN_CONTENT_LENGTH}`
              : `${length} characters`}
          </span>
        </div>

        <Button
          size="lg"
          disabled={isTooShort || isPending}
          onClick={handleSubmit}
          className="px-3 transition-none hover:bg-button-primary-hover active:not-aria-[haspopup]:translate-y-0"
        >
          <SendIcon />
          Post
        </Button>
      </div>
    </div>
  );
};

export default AddPostCard;
