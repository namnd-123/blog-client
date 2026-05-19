"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArticleListItem } from "@/features/posts/components/ArticleListItem";
import { ArticleSkeletonList } from "@/features/posts/components/ArticleSkeleton";
import { ContentState } from "@/features/posts/components/ContentState";
import { usePosts } from "@/features/posts/hooks/use-posts";

export function BlogListPage({
  category,
  tag,
  title = "Blog",
  description = "Browse practical notes on software design, frontend architecture, and product engineering.",
}: {
  category?: string;
  tag?: string;
  title?: string;
  description?: string;
}) {
  const [page, setPage] = useState(1);
  const posts = usePosts({ page, limit: 10, category, tag });
  const totalPages =
    typeof posts.data?.meta?.totalPages === "number"
      ? posts.data.meta.totalPages
      : 1;

  return (
    <>
      <section className="py-10">
        <div className="max-w-3xl space-y-3">
          <h1 className="text-4xl font-semibold">{title}</h1>
          <p className="text-muted-foreground leading-7">{description}</p>
        </div>
      </section>

      <section className="pb-12">
        {posts.isLoading ? <ArticleSkeletonList count={5} /> : null}
        {posts.isError ? (
          <ContentState
            title="Could not load articles"
            description="Check the API connection and retry."
            actionLabel="Retry"
            onAction={() => void posts.refetch()}
          />
        ) : null}
        {posts.data?.data.length === 0 ? (
          <ContentState
            title="No articles found"
            description="Try a different topic or tag."
          />
        ) : null}
        {posts.data?.data.map((post) => (
          <ArticleListItem key={post.id} post={post} />
        ))}

        {posts.data?.data.length ? (
          <div className="mt-8 flex items-center justify-between">
            <Button
              disabled={page <= 1 || posts.isFetching}
              onClick={() => setPage((value) => Math.max(1, value - 1))}
              type="button"
              variant="outline"
            >
              Previous
            </Button>
            <span className="text-muted-foreground text-sm">
              Page {page} of {totalPages}
            </span>
            <Button
              disabled={page >= totalPages || posts.isFetching}
              onClick={() => setPage((value) => value + 1)}
              type="button"
              variant="outline"
            >
              Next
            </Button>
          </div>
        ) : null}
      </section>
    </>
  );
}
