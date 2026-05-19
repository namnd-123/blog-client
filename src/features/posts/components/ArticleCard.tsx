import { ClockIcon } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import type { BlogPost } from "@/types/blog";
import {
  getAuthorName,
  getPostDate,
  getPostHref,
  getPostSummary,
} from "@/features/posts/lib/post-formatters";
import { cn } from "@/lib/utils";

type ArticleCardProps = {
  post: BlogPost;
  featured?: boolean;
};

export function ArticleCard({ post, featured = false }: ArticleCardProps) {
  return (
    <article
      className={cn(
        "group border-border bg-card hover:border-primary/40 grid overflow-hidden rounded-lg border transition-colors",
        featured ? "md:grid-cols-[1.1fr_0.9fr]" : "h-full"
      )}
    >
      <Link
        href={getPostHref(post)}
        className={cn(
          "from-primary/18 via-accent to-secondary block min-h-44 bg-linear-to-br",
          featured ? "md:min-h-80" : "aspect-16/10"
        )}
        aria-label={post.title}
      />
      <div className="flex flex-col gap-4 p-5">
        <div className="flex flex-wrap gap-2">
          {post.categories.slice(0, 2).map((category) => (
            <Badge key={category.id} variant="secondary">
              {category.name}
            </Badge>
          ))}
        </div>
        <div className="space-y-2">
          <h2
            className={cn(
              "font-heading leading-tight font-semibold",
              featured ? "text-3xl md:text-4xl" : "text-xl"
            )}
          >
            <Link href={getPostHref(post)}>{post.title}</Link>
          </h2>
          <p className="text-muted-foreground line-clamp-3 text-sm leading-6">
            {getPostSummary(post)}
          </p>
        </div>
        <div className="text-muted-foreground mt-auto flex flex-wrap items-center gap-3 text-xs">
          <span>{getAuthorName(post)}</span>
          <span aria-hidden="true">/</span>
          <time dateTime={post.publishedAt ?? post.createdAt}>
            {getPostDate(post)}
          </time>
          <span className="inline-flex items-center gap-1">
            <ClockIcon className="size-3" />
            {post.readingTimeMinutes} min read
          </span>
        </div>
      </div>
    </article>
  );
}
