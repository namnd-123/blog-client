import { z } from "zod/v4";

export const commentSchema = z.object({
  content: z
    .string()
    .min(2, "Comment must be at least 2 characters.")
    .max(2000, "Comment must be 2000 characters or fewer."),
});

export type CommentSchema = z.infer<typeof commentSchema>;
