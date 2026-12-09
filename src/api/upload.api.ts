import api from "@/lib/axios.ts";
import type { UploadImageResponse } from "@/types/upload.ts";

export const uploadImage = async (file: File): Promise<string> => {
  const formData = new FormData();
  formData.append("file", file);
  const response = await api.post<UploadImageResponse>("api/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
    timeout: 120_000,
  });
  if (!response.data.file) throw new Error("Couldn't upload the image.");
  return response.data.file;
};
