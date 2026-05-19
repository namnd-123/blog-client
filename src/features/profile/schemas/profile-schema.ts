import { z } from "zod/v4";

export const profileSchema = z.object({
  displayName: z.string().min(2, "Name must be at least 2 characters."),
  bio: z.string().max(500, "Bio must be 500 characters or fewer.").optional(),
  avatarUrl: z.url("Enter a valid image URL.").optional().or(z.literal("")),
});

export type ProfileSchema = z.infer<typeof profileSchema>;
