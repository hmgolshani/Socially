import { useMutation } from "@tanstack/react-query";
import { logout } from "@/api/auth.api.ts";

export const useLogout = () => {
  return useMutation({
    mutationFn: logout,
  });
};
