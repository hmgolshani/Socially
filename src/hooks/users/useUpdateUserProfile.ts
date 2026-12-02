import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateUserProfile } from "@/api/users.api.ts";
import type { UpdateUserProfileInput } from "@/types/users.ts";

export const useUpdateUserProfile = (id: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (values: UpdateUserProfileInput) => {
      if (!id) {
        throw new Error("User ID is required");
      }

      return updateUserProfile(id, values);
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["users", "detail", id],
        }),
        queryClient.invalidateQueries({
          queryKey: ["users", "profile"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["session"],
        }),
      ]);
    },
  });
};
