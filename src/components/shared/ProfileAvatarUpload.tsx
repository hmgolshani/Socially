import UserAvatar from "@/components/shared/UserAvatar.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { MAX_IMAGE_SIZE_MB } from "@/lib/constants.ts";

type ProfileAvatarUploadProps = {
  name: string;
  username: string;
  image?: string | null;
  selectedFile: File | null;
  onFileChange: (file: File | null) => void;
};
const ProfileAvatarUpload = ({
  name,
  username,
  image,
  selectedFile,
  onFileChange,
}: ProfileAvatarUploadProps) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [previewImage, setPreviewImage] = useState<string>();

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    e.target.value = "";

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      toast.error("Please select a JPG, PNG or WebP image.");
      return;
    }

    if (file.size > MAX_IMAGE_SIZE_MB * 1024 * 1024) {
      toast.error(`Image must not exceed ${MAX_IMAGE_SIZE_MB} MB.`);
      return;
    }

    onFileChange(file);
    setPreviewImage(URL.createObjectURL(file));
  };
  useEffect(() => {
    return () => {
      if (previewImage) {
        URL.revokeObjectURL(previewImage);
      }
    };
  }, [previewImage]);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative">
        <UserAvatar
          name={name}
          username={username}
          src={previewImage ?? image}
          size="xl"
          className="size-20 text-3xl"
        />
        <input
          ref={fileRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={handleImageChange}
        />
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="absolute right-0 bottom-0 size-7 rounded-full"
          aria-label="Change profile photo"
          onClick={() => fileRef.current?.click()}
        >
          <Plus className="size-4" />
        </Button>
      </div>
      <p className="text-sm font-medium text-content-primary">
        Change profile photo
      </p>

      {selectedFile && (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => {
            onFileChange(null);
            setPreviewImage(undefined);
          }}
        >
          Cancel selection
        </Button>
      )}
    </div>
  );
};

export default ProfileAvatarUpload;
