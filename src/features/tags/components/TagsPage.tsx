"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { ContentState } from "@/features/posts/components/ContentState";
import { useTags } from "@/features/tags/hooks/use-tags";

export function TagsPage() {
  const tags = useTags();

  return (
    <>
      <section className="py-10">
        <div className="max-w-3xl space-y-3">
          <h1 className="text-4xl font-semibold">Tags</h1>
          <p className="text-muted-foreground leading-7">
            Jump into a focused stream of articles.
          </p>
        </div>
      </section>

      {tags.isError ? (
        <ContentState
          title="Could not load tags"
          description="Check the API connection and retry."
          actionLabel="Retry"
          onAction={() => void tags.refetch()}
        />
      ) : null}

      <div className="flex flex-wrap gap-2 pb-12">
        {(tags.data ?? []).map((tag) => (
          <Link
            className={buttonVariants({ variant: "outline" })}
            href={`/tags/${tag.slug}`}
            key={tag.id}
          >
            #{tag.name}
          </Link>
        ))}
      </div>
    </>
  );
}
