import { loginSchema, registerSchema } from "@/schemas/auth.ts";
import { z } from "zod";

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
