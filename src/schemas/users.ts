import { z } from "zod";

export const updateUserProfileSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  bio: z.string().trim(),
  location: z.string().trim(),
  website: z
    .string()
    .trim()
    .pipe(z.union([z.literal(""), z.url("Invalid website URL")])),
  image: z.string().uuid().optional(),
});
