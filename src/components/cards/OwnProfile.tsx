import { useState } from "react";
import { useSession } from "@/hooks/auth/useSession.ts";
import { useUser } from "@/hooks/users/useUser.ts";
import { useUpdateUserProfile } from "@/hooks/users/useUpdateUserProfile.ts";
import { useUserPosts } from "@/hooks/users/useUserPosts.ts";
import type { UpdateUserProfileInput } from "@/types/users.ts";
import type { Post } from "@/types/post.ts";
import UserProfileCard from "@/components/cards/UserProfileCard";
import UserProfilePostsTabs from "@/components/cards/UserProfilePostsTabs.tsx";
import EditProfileModal from "@/components/modals/EditProfileModal";
import UserProfileSkeleton from "@/components/skeletons/UserProfileSkeleton";
import { Button } from "@/components/ui/button";
import { getUsername } from "@/lib/user.ts";

export default function OwnProfile() {
  const { data: session } = useSession();
  const userId = session?.data.user.id;
  const userQuery = useUser(userId);
  const postsQuery = useUserPosts<Post>(userId);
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
        username={getUsername(user.email)}
        avatarUrl={user.image}
        bio={user.bio}
        location={user.location}
        website={user.website}
        followingCount={user._count.followings}
        followersCount={user._count.followers}
        postsCount={postsQuery.data?.data.length}
        joinedDate={joinedDate}
        buttonText="Edit Profile"
        onAction={() => setIsEditOpen(true)}
      />
      <UserProfilePostsTabs userId={userId} isOwnProfile />
      <EditProfileModal
        key={user.id}
        open={isEditOpen}
        username={getUsername(user.email)}
        image={user.image}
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
