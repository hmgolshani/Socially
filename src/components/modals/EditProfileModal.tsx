import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { updateUserProfileSchema } from "@/schemas/users.ts";
import type { UpdateUserProfileInput } from "@/types/users.ts";
import { X } from "lucide-react";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import ProfileAvatarUpload from "@/components/shared/ProfileAvatarUpload.tsx";
import { useUploadImage } from "@/hooks/upload/useUploadImage.ts";

export type EditProfileValues = UpdateUserProfileInput;
type EditProfileModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialValues?: Partial<EditProfileValues>;
  onSave: (values: EditProfileValues) => void | Promise<void>;
  username:string;
  image?:string|null;
};

type EditProfileFormProps = {
  initialValues?: Partial<EditProfileValues>;
  onSave: (values: EditProfileValues) => void | Promise<void>;
  onClose: () => void;
  username: string;
  image?: string | null;
};

function EditProfileForm({
  initialValues,
  onSave,
  onClose,
  username,
  image,
}: EditProfileFormProps) {
  const id = useId();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const uploadImage =useUploadImage();
  const form = useForm<EditProfileValues>({
    resolver: zodResolver(updateUserProfileSchema),
    defaultValues: {
      name: initialValues?.name ?? "",
      bio: initialValues?.bio ?? "",
      location: initialValues?.location ?? "",
      website: initialValues?.website ?? "",
    },
  });

  const { errors, isSubmitting } = form.formState;

  const handleSubmit = form.handleSubmit(async (values) => {
    form.clearErrors("root");

    try {
      if (selectedFile) {
        const imageId = await uploadImage.mutateAsync(selectedFile);

        await onSave({
          ...values,
          image: imageId,
        });
      } else {
        await onSave(values);
      }

      onClose();
    } catch {
      form.setError("root.server", {
        type: "server",
        message: "Failed to save profile. Please try again.",
      });
    }
  });

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <DialogTitle className="text-xl font-semibold text-content-primary">
          Edit Profile
        </DialogTitle>
        <DialogClose
          aria-label="Close"
          render={
            <Button className="size-8 rounded-md" size="icon" variant="ghost" />
          }
        >
          <X aria-hidden="true" className="size-4" />
        </DialogClose>
      </div>

      <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
        <ProfileAvatarUpload
          name={initialValues?.name ?? ""}
          username={username}
          image={image}
          selectedFile={selectedFile}
          onFileChange={setSelectedFile}
        />
        <Field className="gap-2" data-invalid={!!errors.name}>
          <FieldLabel htmlFor={`${id}-name`}>Name</FieldLabel>
          <Input
            autoComplete="name"
            className="h-9 rounded-md"
            id={`${id}-name`}
            required
            {...form.register("name")}
            aria-invalid={!!errors.name}
          />
          <FieldError errors={[errors.name]} />
        </Field>

        <Field className="gap-2" data-invalid={!!errors.bio}>
          <FieldLabel htmlFor={`${id}-bio`}>Bio</FieldLabel>
          <Textarea
            className="h-[116px] min-h-[116px] resize-none rounded-md"
            id={`${id}-bio`}
            placeholder="Enter your Bio"
            {...form.register("bio")}
            aria-invalid={!!errors.bio}
          />
          <FieldError errors={[errors.bio]} />
        </Field>

        <Field className="gap-2" data-invalid={!!errors.location}>
          <FieldLabel htmlFor={`${id}-location`}>Location</FieldLabel>
          <Input
            autoComplete="address-level2"
            className="h-9 rounded-md"
            id={`${id}-location`}
            placeholder="Where you are at"
            {...form.register("location")}
            aria-invalid={!!errors.location}
          />
          <FieldError errors={[errors.location]} />
        </Field>

        <Field className="gap-2" data-invalid={!!errors.website}>
          <FieldLabel htmlFor={`${id}-website`}>Website</FieldLabel>
          <Input
            autoComplete="url"
            className="h-9 rounded-md"
            id={`${id}-website`}
            placeholder="Your personal website"
            type="url"
            {...form.register("website")}
            aria-invalid={!!errors.website}
          />
          <FieldError errors={[errors.website]} />
        </Field>
        <FieldError errors={[errors.root?.server]} />
        <div className="flex justify-end pt-1">
          <Button
            className="h-9 min-w-[142px] rounded-md"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </form>
    </>
  );
}

export default function EditProfileModal({
  open,
  onOpenChange,
  initialValues,
  onSave,
  username,
  image,
}: EditProfileModalProps) {
  const close = () => onOpenChange(false);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[calc(100%-2rem)] [scrollbar-width:thin] [scrollbar-color:#8884_transparent] gap-0 overflow-y-auto rounded-lg border border-layout-border bg-layout-card p-6 text-content-primary shadow-lg ring-0 sm:max-w-125 data-open:animate-none data-closed:animate-none"
      >
        {open && (
          <EditProfileForm
            initialValues={initialValues}
            onSave={onSave}
            onClose={close}
            username={username}
            image={image}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
