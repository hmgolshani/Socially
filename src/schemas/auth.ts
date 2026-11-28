import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .pipe(z.email("Invalid email address")),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters long")
    .max(16, "Password must be at most 16 characters long"),
});

export const registerSchema = loginSchema.extend({
  name: z
    .string()
    .trim()
    .min(1, "Name is required")
    .max(50, "Name must be at most 50 characters long"),
});
