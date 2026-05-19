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

export function ArticleListItem({ post }: { post: BlogPost }) {
  return (
    <article className="border-border grid gap-4 border-b py-5 last:border-b-0 sm:grid-cols-[1fr_160px]">
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {post.tags.slice(0, 3).map((tag) => (
            <Badge key={tag.id} variant="outline">
              {tag.name}
            </Badge>
          ))}
        </div>
        <div className="space-y-2">
          <h2 className="text-xl leading-tight font-semibold">
            <Link href={getPostHref(post)}>{post.title}</Link>
          </h2>
          <p className="text-muted-foreground line-clamp-2 text-sm leading-6">
            {getPostSummary(post)}
          </p>
        </div>
        <div className="text-muted-foreground flex flex-wrap items-center gap-3 text-xs">
          <span>{getAuthorName(post)}</span>
          <time dateTime={post.publishedAt ?? post.createdAt}>
            {getPostDate(post)}
          </time>
          <span className="inline-flex items-center gap-1">
            <ClockIcon className="size-3" />
            {post.readingTimeMinutes} min read
          </span>
        </div>
      </div>
      <Link
        href={getPostHref(post)}
        className="from-primary/15 via-accent to-secondary hidden rounded-lg bg-linear-to-br sm:block"
        aria-label={post.title}
      />
    </article>
  );
}
