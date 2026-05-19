"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import {
  articleSchema,
  type ArticleSchema,
} from "@/features/studio/schemas/article-schema";
import { useTags } from "@/features/tags/hooks/use-tags";
import { useTopics } from "@/features/topics/hooks/use-topics";
import { ARTICLE_STATUS, ARTICLE_STATUSES, type BlogPost } from "@/types/blog";

type ArticleFormProps = {
  article?: BlogPost;
  isPending: boolean;
  onSubmit: (input: ArticleSchema) => void;
};

export function ArticleForm({
  article,
  isPending,
  onSubmit,
}: ArticleFormProps) {
  const topics = useTopics();
  const tags = useTags();
  const {
    formState: { errors },
    handleSubmit,
    register,
    reset,
  } = useForm<ArticleSchema>({
    resolver: zodResolver(articleSchema),
    defaultValues: {
      categoryIds: [],
      content: "",
      excerpt: "",
      slug: "",
      status: ARTICLE_STATUS.draft,
      tagIds: [],
      title: "",
    },
  });

  useEffect(() => {
    if (article) {
      reset({
        categoryIds: article.categories.map((category) => category.id),
        content: article.content ?? "",
        excerpt: article.excerpt ?? "",
        slug: article.slug,
        status: article.status as ArticleSchema["status"],
        tagIds: article.tags.map((tag) => tag.id),
        title: article.title,
      });
    }
  }, [article, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <FieldGroup>
        <Field data-invalid={Boolean(errors.title)}>
          <FieldLabel htmlFor="title">Title</FieldLabel>
          <Input
            aria-invalid={Boolean(errors.title)}
            id="title"
            {...register("title")}
          />
          <FieldError errors={[errors.title]} />
        </Field>
        <Field data-invalid={Boolean(errors.slug)}>
          <FieldLabel htmlFor="slug">Slug</FieldLabel>
          <Input
            aria-invalid={Boolean(errors.slug)}
            id="slug"
            {...register("slug")}
          />
          <FieldError errors={[errors.slug]} />
        </Field>
        <Field data-invalid={Boolean(errors.excerpt)}>
          <FieldLabel htmlFor="excerpt">Excerpt</FieldLabel>
          <textarea
            aria-invalid={Boolean(errors.excerpt)}
            className="border-input bg-background focus-visible:ring-ring min-h-24 w-full rounded-lg border px-3 py-2 text-sm outline-none focus-visible:ring-3"
            id="excerpt"
            {...register("excerpt")}
          />
          <FieldError errors={[errors.excerpt]} />
        </Field>
        <Field data-invalid={Boolean(errors.status)}>
          <FieldLabel htmlFor="status">Status</FieldLabel>
          <select
            aria-invalid={Boolean(errors.status)}
            className="border-input bg-background focus-visible:ring-ring h-8 w-full rounded-lg border px-2.5 text-sm outline-none focus-visible:ring-3"
            id="status"
            {...register("status")}
          >
            {ARTICLE_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
          <FieldError errors={[errors.status]} />
        </Field>
        <Field data-invalid={Boolean(errors.categoryIds)}>
          <FieldLabel>Topics</FieldLabel>
          <div className="border-border grid max-h-40 gap-2 overflow-y-auto rounded-lg border p-3 sm:grid-cols-2">
            {(topics.data ?? []).map((topic) => (
              <label className="flex items-center gap-2 text-sm" key={topic.id}>
                <input
                  className="accent-primary size-4"
                  type="checkbox"
                  value={topic.id}
                  {...register("categoryIds")}
                />
                <span>{topic.name}</span>
              </label>
            ))}
            {!topics.isLoading && !topics.data?.length ? (
              <p className="text-muted-foreground text-sm">
                No topics available.
              </p>
            ) : null}
            {topics.isLoading ? (
              <p className="text-muted-foreground text-sm">Loading topics...</p>
            ) : null}
          </div>
          <FieldError errors={[errors.categoryIds]} />
        </Field>
        <Field data-invalid={Boolean(errors.tagIds)}>
          <FieldLabel>Tags</FieldLabel>
          <div className="border-border grid max-h-40 gap-2 overflow-y-auto rounded-lg border p-3 sm:grid-cols-2">
            {(tags.data ?? []).map((tag) => (
              <label className="flex items-center gap-2 text-sm" key={tag.id}>
                <input
                  className="accent-primary size-4"
                  type="checkbox"
                  value={tag.id}
                  {...register("tagIds")}
                />
                <span>#{tag.name}</span>
              </label>
            ))}
            {!tags.isLoading && !tags.data?.length ? (
              <p className="text-muted-foreground text-sm">
                No tags available.
              </p>
            ) : null}
            {tags.isLoading ? (
              <p className="text-muted-foreground text-sm">Loading tags...</p>
            ) : null}
          </div>
          <FieldError errors={[errors.tagIds]} />
        </Field>
        <Field data-invalid={Boolean(errors.content)}>
          <FieldLabel htmlFor="content">Markdown content</FieldLabel>
          <textarea
            aria-invalid={Boolean(errors.content)}
            className="border-input bg-background focus-visible:ring-ring min-h-80 w-full rounded-lg border px-3 py-2 font-mono text-sm outline-none focus-visible:ring-3"
            id="content"
            {...register("content")}
          />
          <FieldError errors={[errors.content]} />
        </Field>
        <Button disabled={isPending} type="submit">
          {isPending ? <Spinner data-icon="inline-start" /> : null}
          Save article
        </Button>
      </FieldGroup>
    </form>
  );
}
