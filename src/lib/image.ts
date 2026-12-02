import { IMAGE_BASE_URL } from "@/lib/constants.ts";

export const getImageUrl = (id?: string | null) =>
  id ? `${IMAGE_BASE_URL}/${id}/` : undefined;
