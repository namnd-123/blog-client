"use client";

import { SearchIcon } from "lucide-react";
import { useState } from "react";
import { useDebounce } from "use-debounce";
import { Input } from "@/components/ui/input";
import { ArticleListItem } from "@/features/posts/components/ArticleListItem";
import { ArticleSkeletonList } from "@/features/posts/components/ArticleSkeleton";
import { ContentState } from "@/features/posts/components/ContentState";
import { useSearchPosts } from "@/features/posts/hooks/use-posts";

export function SearchPage() {
  const [query, setQuery] = useState("");
  const [debouncedQuery] = useDebounce(query, 250);
  const posts = useSearchPosts({ q: debouncedQuery, limit: 20 });

  return (
    <>
      <section className="py-10">
        <div className="max-w-3xl space-y-4">
          <h1 className="text-4xl font-semibold">Search</h1>
          <p className="text-muted-foreground leading-7">
            Find notes by title, excerpt, or article content.
          </p>
          <div className="relative">
            <SearchIcon className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
            <Input
              className="pl-9"
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search articles..."
              value={query}
            />
          </div>
        </div>
      </section>

      <section className="pb-12">
        {posts.isLoading ? <ArticleSkeletonList count={4} /> : null}
        {posts.isError ? (
          <ContentState
            title="Search is unavailable"
            description="Check the API connection and retry."
            actionLabel="Retry"
            onAction={() => void posts.refetch()}
          />
        ) : null}
        {posts.data?.data.length === 0 ? (
          <ContentState
            title="No results"
            description="Try a different keyword or remove filters."
          />
        ) : null}
        {posts.data?.data.map((post) => (
          <ArticleListItem key={post.id} post={post} />
        ))}
      </section>
    </>
  );
}
