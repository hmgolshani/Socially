import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .pipe(z.email("Invalid email address")),
  password: z
    .string()
    .min(1, "Password is required")
    .min(6, "Password must be at least 6 characters long")
    .max(16, "Password must be at most 16 characters long"),
});

export const registerSchema = loginSchema.extend({
  name: z
    .string()
    .trim()
    .min(1, "Name is required")
    .min(3, "Name must be at least 3 characters long")
    .max(50, "Name must be at most 50 characters long")
    .regex(/\p{L}/u, "Name must contain letters"),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .max(254, "Email is too long")
    .refine((email) => email.includes("@"), {
      message: "Email must contain an @ symbol",
    })
    .pipe(z.email("Invalid email format")),
  password: z
    .string()
    .min(1, "Password is required")
    .min(8, "Password must be at least 8 characters long")
    .max(16, "Password must be at most 16 characters long")
    .refine((password) => password.trim().length > 0, {
      message: "Password cannot contain only spaces",
    }),
});
