"use client";

import { ArticleListItem } from "@/features/posts/components/ArticleListItem";
import { ContentState } from "@/features/posts/components/ContentState";
import { useSeries } from "@/features/series/hooks/use-series";

export function SeriesDetailPage({ slug }: { slug: string }) {
  const series = useSeries(slug);

  return (
    <>
      <section className="py-10">
        <div className="max-w-3xl space-y-3">
          <h1 className="text-4xl font-semibold">
            {series.data?.title ?? "Series"}
          </h1>
          {series.data?.description ? (
            <p className="text-muted-foreground leading-7">
              {series.data.description}
            </p>
          ) : null}
        </div>
      </section>

      {series.isError ? (
        <ContentState
          title="Series not found"
          description="The series may have moved, or the API is unavailable."
          actionLabel="Retry"
          onAction={() => void series.refetch()}
        />
      ) : null}

      <section className="pb-12">
        {series.data?.posts.map((item) => (
          <ArticleListItem key={item.postId} post={item.post} />
        ))}
      </section>
    </>
  );
}
