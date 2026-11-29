import { register } from "@/api/auth.api";
import { useMutation } from "@tanstack/react-query";

export const useRegister = () => {
  return useMutation({
    mutationFn: register,
  });
};
