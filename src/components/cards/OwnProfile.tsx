import { useState } from "react";
import { useSession } from "@/hooks/auth/useSession.ts";
import { useUser } from "@/hooks/users/useUser.ts";
import { useUpdateUserProfile } from "@/hooks/users/useUpdateUserProfile.ts";
import type { UpdateUserProfileInput } from "@/types/users.ts";
import UserProfileCard from "@/components/cards/UserProfileCard";
import UserProfilePostsTabs from "@/components/cards/UserProfilePostsTabs.tsx";
import EditProfileModal from "@/components/modals/EditProfileModal";
import UserProfileSkeleton from "@/components/skeletons/UserProfileSkeleton";
import { Button } from "@/components/ui/button";

export default function OwnProfile() {
  const { data: session } = useSession();
  const userId = session?.data.user.id;
  const userQuery = useUser(userId);
  const updateProfile = useUpdateUserProfile(userId ?? "");
  const [isEditOpen, setIsEditOpen] = useState(false);

  if (!userId) {
    return <p>Please sign in to view your profile.</p>;
  }

  if (userQuery.isPaused && !userQuery.data) {
    return <p>You are offline. Please check your connection.</p>;
  }

  if (userQuery.isPending) {
    return <UserProfileSkeleton />;
  }

  if (userQuery.isError && !userQuery.data) {
    return (
      <div role="alert" className="flex flex-col items-start gap-3">
        <p>Failed to load your profile.</p>
        <Button
          onClick={() => void userQuery.refetch()}
          disabled={userQuery.isFetching}
        >
          {userQuery.isFetching ? "Retrying..." : "Try again"}
        </Button>
      </div>
    );
  }

  const user = userQuery.data!.data;

  const handleSave = async (values: UpdateUserProfileInput) => {
    const result = await updateProfile.mutateAsync(values);
    if (!result.success) {
      throw new Error(result.message);
    }
  };

  const joinedDate = new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  }).format(new Date(user.createdAt));

  return (
    <div className="flex flex-col gap-6">
      {userQuery.isError && (
        <p role="alert">Could not refresh your profile. Showing saved data.</p>
      )}
      <UserProfileCard
        userId={user.id}
        displayName={user.name}
        avatarUrl={user.image}
        followingCount={user._count.followings}
        followersCount={user._count.followers}
        joinedDate={joinedDate}
        buttonText="Edit Profile"
        onAction={() => setIsEditOpen(true)}
      />
      <UserProfilePostsTabs userId={userId} isOwnProfile />
      <EditProfileModal
        key={user.id}
        open={isEditOpen}
        onOpenChange={setIsEditOpen}
        initialValues={{
          name: user.name,
          bio: user.bio ?? "",
          location: user.location ?? "",
          website: user.website ?? "",
        }}
        onSave={handleSave}
      />
    </div>
  );
}
