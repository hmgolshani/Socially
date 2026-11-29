import { register } from "@/api/auth.api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useRegister = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: register,
    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: ["session"],
      });
    },
  });
};
