import { useMutation, useQueryClient } from "@tanstack/react-query";
import { logout } from "@/api/auth.api.ts";

export const useLogout = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: logout,
    onSuccess: async () => {
      await queryClient.cancelQueries();
      queryClient.clear();
    },
  });
};
