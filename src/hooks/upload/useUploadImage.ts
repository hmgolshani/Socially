import { useMutation } from "@tanstack/react-query";
import { uploadImage } from "@/api/upload.api.ts";

export const useUploadImage = () => {
  return useMutation({
    mutationFn: uploadImage,
  });
};
