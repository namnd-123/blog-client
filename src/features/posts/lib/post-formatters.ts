import { format } from "date-fns";
import type { BlogPost } from "@/types/blog";

export function getAuthorName(post: Pick<BlogPost, "author">) {
  return post.author.displayName ?? post.author.email.split("@")[0] ?? "Author";
}

export function getPostDate(post: Pick<BlogPost, "publishedAt" | "createdAt">) {
  const value = post.publishedAt ?? post.createdAt;
  return format(new Date(value), "MMM d, yyyy");
}

export function getPostHref(post: Pick<BlogPost, "slug">) {
  return `/blog/${post.slug}`;
}

export function getPostSummary(post: Pick<BlogPost, "excerpt" | "content">) {
  if (post.excerpt) return post.excerpt;
  return (post.content ?? "")
    .replace(/[#*_>`\-[\]()]/g, "")
    .slice(0, 180)
    .trim();
}
