"use client";

import Link from "next/link";
import { ContentState } from "@/features/posts/components/ContentState";
import { useTopics } from "@/features/topics/hooks/use-topics";

export function TopicsPage() {
  const topics = useTopics();

  return (
    <>
      <section className="py-10">
        <div className="max-w-3xl space-y-3">
          <h1 className="text-4xl font-semibold">Topics</h1>
          <p className="text-muted-foreground leading-7">
            Browse articles by durable subject areas.
          </p>
        </div>
      </section>

      {topics.isError ? (
        <ContentState
          title="Could not load topics"
          description="Check the API connection and retry."
          actionLabel="Retry"
          onAction={() => void topics.refetch()}
        />
      ) : null}

      <div className="grid gap-3 pb-12 sm:grid-cols-2 lg:grid-cols-3">
        {(topics.data ?? []).map((topic) => (
          <Link
            className="border-border bg-card hover:border-primary/40 rounded-lg border p-5 transition-colors"
            href={`/topics/${topic.slug}`}
            key={topic.id}
          >
            <h2 className="font-semibold">{topic.name}</h2>
            {topic.description ? (
              <p className="text-muted-foreground mt-2 text-sm leading-6">
                {topic.description}
              </p>
            ) : null}
          </Link>
        ))}
      </div>

      {topics.data?.length === 0 ? (
        <ContentState
          title="No topics yet"
          description="Topics will appear here."
        />
      ) : null}
    </>
  );
}
