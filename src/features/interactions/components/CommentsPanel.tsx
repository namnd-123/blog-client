"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";
import {
  useComments,
  useCreateComment,
} from "@/features/interactions/hooks/use-comments";
import {
  commentSchema,
  type CommentSchema,
} from "@/features/interactions/schemas/comment-schema";
import { getAuthorName } from "@/features/posts/lib/post-formatters";
import { useAppStore } from "@/stores/use-app-store";

export function CommentsPanel({ postId }: { postId: string }) {
  const user = useAppStore((state) => state.user);
  const comments = useComments(postId);
  const create = useCreateComment(postId);
  const {
    formState: { errors },
    handleSubmit,
    register,
    reset,
  } = useForm<CommentSchema>({
    resolver: zodResolver(commentSchema),
    defaultValues: { content: "" },
  });

  return (
    <section className="border-border mt-10 border-t pt-8">
      <h2 className="text-2xl font-semibold">Comments</h2>
      <div className="mt-5 space-y-4">
        {comments.data?.map((comment) => (
          <article
            className="border-border rounded-lg border p-4"
            key={comment.id}
          >
            <div className="text-sm font-medium">{getAuthorName(comment)}</div>
            <p className="text-muted-foreground mt-2 text-sm leading-6">
              {comment.content}
            </p>
          </article>
        ))}
        {comments.data?.length === 0 ? (
          <p className="text-muted-foreground text-sm">
            No comments yet. Start the conversation.
          </p>
        ) : null}
      </div>

      <form
        className="mt-6"
        onSubmit={handleSubmit((data) =>
          create.mutate(data, {
            onSuccess: () => reset(),
          })
        )}
      >
        <FieldGroup>
          <Field data-invalid={Boolean(errors.content)}>
            <FieldLabel htmlFor="comment">Add a comment</FieldLabel>
            <textarea
              aria-invalid={Boolean(errors.content)}
              className="border-input bg-background ring-offset-background placeholder:text-muted-foreground focus-visible:ring-ring min-h-28 w-full rounded-lg border px-3 py-2 text-sm outline-none focus-visible:ring-3 disabled:cursor-not-allowed disabled:opacity-50"
              disabled={!user || create.isPending}
              id="comment"
              placeholder={
                user ? "Share your thoughts..." : "Sign in to comment."
              }
              {...register("content")}
            />
            <FieldError errors={[errors.content]} />
          </Field>
          <Button disabled={!user || create.isPending} type="submit">
            {create.isPending ? <Spinner data-icon="inline-start" /> : null}
            Comment
          </Button>
        </FieldGroup>
      </form>
    </section>
  );
}
