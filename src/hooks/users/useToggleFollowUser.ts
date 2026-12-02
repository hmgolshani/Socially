import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toggleFollowUser } from "@/api/users.api.ts";

export const useToggleFollowUser = (userId: string, viewerId?: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["users", "follow", viewerId, userId],
    // A toggle must never be automatically replayed after an ambiguous failure.
    retry: false,
    networkMode: "always",
    mutationFn: async () => {
      if (!viewerId) throw new Error("Please sign in first");
      if (!userId || userId === viewerId) {
        throw new Error("You cannot follow your own account");
      }
      return toggleFollowUser(userId);
    },
    // Refetch even on error: the server may have applied the toggle before timeout.
    onSettled: async () => {
      await queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
};
