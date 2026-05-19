import { z } from "zod/v4";

export const registerSchema = z.object({
  email: z.email("Enter a valid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
  displayName: z.string().min(2, "Name must be at least 2 characters."),
});

export type RegisterSchema = z.infer<typeof registerSchema>;
