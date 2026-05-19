"use client";

import {
  EditIcon,
  EyeIcon,
  ImageIcon,
  PlusIcon,
  SearchIcon,
  SendIcon,
  TrashIcon,
} from "lucide-react";
import Link from "next/link";
import { useDeferredValue, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ContentState } from "@/features/posts/components/ContentState";
import {
  getArticleLikes,
  getArticleShares,
  getArticleViews,
} from "@/features/studio/lib/article-stats";
import {
  useDeleteArticle,
  useMyArticles,
  usePublishArticle,
} from "@/features/studio/hooks/use-studio-articles";
import {
  ARTICLE_STATUS,
  ARTICLE_STATUSES,
  type ArticleStatus,
} from "@/types/blog";
import { getPostDate } from "@/features/posts/lib/post-formatters";

const ARTICLE_PAGE_SIZE = 10;

const statusOptions = ["ALL", ...ARTICLE_STATUSES] as const;

type StudioArticlesPageProps = {
  title?: string;
  description?: string;
  showMediaLink?: boolean;
};

export function StudioArticlesPage({
  title = "Articles",
  description = "Manage your drafts, published articles, and reader activity.",
  showMediaLink = false,
}: StudioArticlesPageProps) {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<ArticleStatus | "ALL">("ALL");
  const deferredSearch = useDeferredValue(search);
  const articles = useMyArticles({
    limit: ARTICLE_PAGE_SIZE,
    page,
    q: deferredSearch,
    status,
  });
  const publish = usePublishArticle();
  const deleteArticle = useDeleteArticle();
  const rows = articles.data?.data ?? [];
  const totalPages =
    typeof articles.data?.meta?.totalPages === "number"
      ? articles.data.meta.totalPages
      : 1;
  const totalArticles =
    typeof articles.data?.meta?.total === "number"
      ? articles.data.meta.total
      : rows.length;

  return (
    <>
      <section className="py-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-4xl font-semibold">{title}</h1>
            <p className="text-muted-foreground mt-2">{description}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {showMediaLink ? (
              <Link
                className={buttonVariants({ variant: "outline" })}
                href="/studio/media"
              >
                <ImageIcon data-icon="inline-start" />
                Media
              </Link>
            ) : null}
            <Link className={buttonVariants()} href="/studio/articles/new">
              <PlusIcon data-icon="inline-start" />
              New article
            </Link>
          </div>
        </div>
      </section>

      <section className="border-border bg-card mb-5 rounded-lg border p-4">
        <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_180px]">
          <div className="relative">
            <SearchIcon className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
            <Input
              className="pl-9"
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Search your articles..."
              value={search}
            />
          </div>
          <select
            className="border-input bg-background focus-visible:ring-ring h-8 rounded-lg border px-2.5 text-sm outline-none focus-visible:ring-3"
            onChange={(event) => {
              setStatus(event.target.value as ArticleStatus | "ALL");
              setPage(1);
            }}
            value={status}
          >
            {statusOptions.map((option) => (
              <option key={option} value={option}>
                {option === "ALL" ? "All statuses" : option}
              </option>
            ))}
          </select>
        </div>
      </section>

      {articles.isError ? (
        <ContentState
          title="Could not load your articles"
          description="Sign in and retry."
          actionLabel="Retry"
          onAction={() => void articles.refetch()}
        />
      ) : null}

      <section className="pb-12">
        <div className="border-border bg-card overflow-hidden rounded-lg border">
          <div className="border-border flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3">
            <div>
              <h2 className="font-semibold">Your articles</h2>
              <p className="text-muted-foreground text-sm">
                {totalArticles} total articles
              </p>
            </div>
            {articles.isFetching ? (
              <span className="text-muted-foreground text-sm">
                Refreshing...
              </span>
            ) : null}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[920px] text-sm">
              <thead className="bg-muted/60 text-muted-foreground">
                <tr className="text-left">
                  <th className="px-4 py-3 font-medium">Article</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Updated</th>
                  <th className="px-4 py-3 text-right font-medium">Views</th>
                  <th className="px-4 py-3 text-right font-medium">Likes</th>
                  <th className="px-4 py-3 text-right font-medium">Shares</th>
                  <th className="px-4 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {articles.isLoading
                  ? Array.from({ length: 5 }).map((_, index) => (
                      <tr className="border-border border-t" key={index}>
                        <td className="px-4 py-4" colSpan={7}>
                          <div className="bg-muted h-5 w-full max-w-xl animate-pulse rounded" />
                        </td>
                      </tr>
                    ))
                  : null}
                {rows.map((article) => (
                  <tr className="border-border border-t" key={article.id}>
                    <td className="px-4 py-3">
                      <div className="max-w-md">
                        <Link
                          className="hover:text-primary font-medium"
                          href={`/studio/articles/${article.id}/edit`}
                        >
                          {article.title}
                        </Link>
                        <p className="text-muted-foreground mt-1 line-clamp-1">
                          {article.excerpt ?? article.slug}
                        </p>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <Badge
                        variant={
                          article.status === ARTICLE_STATUS.published
                            ? "default"
                            : "outline"
                        }
                      >
                        {article.status ?? "DRAFT"}
                      </Badge>
                    </td>
                    <td className="text-muted-foreground px-4 py-3">
                      {getPostDate(article)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {getArticleViews(article).toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {getArticleLikes(article).toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {getArticleShares(article).toLocaleString()}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <Link
                          aria-label={`Preview ${article.title}`}
                          className={buttonVariants({
                            size: "icon-sm",
                            variant: "outline",
                          })}
                          href={`/studio/articles/${article.id}/preview`}
                        >
                          <EyeIcon />
                        </Link>
                        <Link
                          aria-label={`Edit ${article.title}`}
                          className={buttonVariants({
                            size: "icon-sm",
                            variant: "outline",
                          })}
                          href={`/studio/articles/${article.id}/edit`}
                        >
                          <EditIcon />
                        </Link>
                        <Button
                          aria-label={`Publish ${article.title}`}
                          disabled={
                            publish.isPending ||
                            article.status === ARTICLE_STATUS.published
                          }
                          onClick={() => publish.mutate(article.id)}
                          size="icon-sm"
                          type="button"
                        >
                          <SendIcon />
                        </Button>
                        <Button
                          aria-label={`Delete ${article.title}`}
                          disabled={deleteArticle.isPending}
                          onClick={() => deleteArticle.mutate(article.id)}
                          size="icon-sm"
                          type="button"
                          variant="destructive"
                        >
                          <TrashIcon />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {!articles.isLoading && rows.length === 0 ? (
            <div className="px-4 py-10">
              <ContentState
                title="No articles found"
                description="Adjust the search or status filter."
              />
            </div>
          ) : null}
        </div>

        <div className="mt-5 flex items-center justify-between">
          <Button
            disabled={page <= 1 || articles.isFetching}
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
            disabled={page >= totalPages || articles.isFetching}
            onClick={() => setPage((value) => value + 1)}
            type="button"
            variant="outline"
          >
            Next
          </Button>
        </div>
      </section>
    </>
  );
}
