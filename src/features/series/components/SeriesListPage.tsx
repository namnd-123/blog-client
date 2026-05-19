"use client";

import Link from "next/link";
import { ContentState } from "@/features/posts/components/ContentState";
import { useSeriesList } from "@/features/series/hooks/use-series";

export function SeriesListPage() {
  const series = useSeriesList();

  return (
    <>
      <section className="py-10">
        <div className="max-w-3xl space-y-3">
          <h1 className="text-4xl font-semibold">Series</h1>
          <p className="text-muted-foreground leading-7">
            Follow connected article sequences from first principle to practice.
          </p>
        </div>
      </section>

      {series.isError ? (
        <ContentState
          title="Could not load series"
          description="Check the API connection and retry."
          actionLabel="Retry"
          onAction={() => void series.refetch()}
        />
      ) : null}

      <div className="grid gap-4 pb-12 md:grid-cols-2">
        {(series.data ?? []).map((item) => (
          <Link
            className="border-border bg-card hover:border-primary/40 rounded-lg border p-5 transition-colors"
            href={`/series/${item.slug}`}
            key={item.id}
          >
            <h2 className="text-xl font-semibold">{item.title}</h2>
            {item.description ? (
              <p className="text-muted-foreground mt-2 text-sm leading-6">
                {item.description}
              </p>
            ) : null}
            <p className="text-muted-foreground mt-4 text-xs">
              {item.posts.length} articles
            </p>
          </Link>
        ))}
      </div>
    </>
  );
}
