"use client";

import { MarkdownContent } from "@/features/posts/components/MarkdownContent";
import { useMyArticle } from "@/features/studio/hooks/use-studio-articles";

export function PreviewArticlePage({ id }: { id: string }) {
  const article = useMyArticle(id);

  return (
    <>
      <article className="mx-auto max-w-3xl py-10">
        <h1 className="text-4xl font-semibold">
          {article.data?.title ?? "Preview"}
        </h1>
        {article.data?.excerpt ? (
          <p className="text-muted-foreground mt-4 text-lg leading-8">
            {article.data.excerpt}
          </p>
        ) : null}
        <div className="mt-8">
          <MarkdownContent content={article.data?.content ?? ""} />
        </div>
      </article>
    </>
  );
}
