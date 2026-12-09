import { useMutation, useQueryClient } from "@tanstack/react-query";
import { logout } from "@/api/auth.api.ts";

export const useLogout = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: logout,
    onSuccess: async () => {
      await queryClient.cancelQueries();
      queryClient.setQueryData(["session"], null);

      queryClient.removeQueries({
        predicate: (query) => query.queryKey[0] !== "session",
        type: "inactive",
      });

      await queryClient.invalidateQueries({
        predicate: (query) => query.queryKey[0] !== "session",
      });
    },
  });
};
