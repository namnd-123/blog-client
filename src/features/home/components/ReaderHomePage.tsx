"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { ArticleCard } from "@/features/posts/components/ArticleCard";
import { ArticleListItem } from "@/features/posts/components/ArticleListItem";
import { ArticleSkeletonList } from "@/features/posts/components/ArticleSkeleton";
import { ContentState } from "@/features/posts/components/ContentState";
import { usePosts } from "@/features/posts/hooks/use-posts";
import { useSeriesList } from "@/features/series/hooks/use-series";
import { useTags } from "@/features/tags/hooks/use-tags";
import { useTopics } from "@/features/topics/hooks/use-topics";

export function ReaderHomePage() {
  const posts = usePosts({ limit: 6 });
  const topics = useTopics();
  const tags = useTags();
  const series = useSeriesList();
  const featured = posts.data?.data.find(
    (post) => post.featured || post.pinned
  );
  const latest =
    posts.data?.data.filter((post) => post.id !== featured?.id) ?? [];

  return (
    <>
      <section className="grid gap-8 py-10 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="space-y-6">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-4xl leading-tight font-semibold md:text-5xl">
              Ideas, systems, and field notes for building better software.
            </h1>
            <p className="text-muted-foreground max-w-2xl text-base leading-7">
              Nam Notes collects practical writing on API design, frontend
              architecture, product engineering, and the habits that keep
              systems maintainable.
            </p>
          </div>

          {posts.isLoading ? <ArticleSkeletonList count={3} /> : null}
          {posts.isError ? (
            <ContentState
              title="Could not load articles"
              description="Start the blog API or check NEXT_PUBLIC_API_URL, then retry."
              actionLabel="Retry"
              onAction={() => void posts.refetch()}
            />
          ) : null}
          {featured ? <ArticleCard post={featured} featured /> : null}
        </div>

        <aside className="space-y-6 lg:pt-36">
          <section className="border-border rounded-lg border p-4">
            <h2 className="font-semibold">Topics</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {(topics.data ?? []).slice(0, 8).map((topic) => (
                <Link
                  key={topic.id}
                  className={buttonVariants({ size: "sm", variant: "outline" })}
                  href={`/topics/${topic.slug}`}
                >
                  {topic.name}
                </Link>
              ))}
            </div>
          </section>
          <section className="border-border rounded-lg border p-4">
            <h2 className="font-semibold">Popular tags</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {(tags.data ?? []).slice(0, 12).map((tag) => (
                <Link
                  key={tag.id}
                  className={buttonVariants({ size: "sm", variant: "ghost" })}
                  href={`/tags/${tag.slug}`}
                >
                  #{tag.name}
                </Link>
              ))}
            </div>
          </section>
          <section className="border-border rounded-lg border p-4">
            <h2 className="font-semibold">Series</h2>
            <div className="mt-3 space-y-3">
              {(series.data ?? []).slice(0, 3).map((item) => (
                <Link
                  className="hover:text-primary block text-sm font-medium"
                  href={`/series/${item.slug}`}
                  key={item.id}
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </section>
        </aside>
      </section>

      {latest.length ? (
        <section className="border-border border-t py-10">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="text-2xl font-semibold">Latest articles</h2>
            <Link
              className={buttonVariants({ variant: "outline" })}
              href="/blog"
            >
              View all
            </Link>
          </div>
          <div>
            {latest.map((post) => (
              <ArticleListItem key={post.id} post={post} />
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}
