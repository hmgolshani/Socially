import { z } from "zod";

export const MAX_BIO_LENGTH = 160;

export const updateUserProfileSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  bio: z
    .string()
    .trim()
    .max(MAX_BIO_LENGTH, `Bio must be ${MAX_BIO_LENGTH} characters or fewer`),
  location: z.string().trim(),
  website: z
    .string()
    .trim()
    .pipe(z.union([z.literal(""), z.url("Invalid website URL")])),
  image: z.string().uuid().optional(),
});
