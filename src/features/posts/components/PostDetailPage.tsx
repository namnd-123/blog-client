"use client";

import { useEffect } from "react";
import {
  BookmarkIcon,
  MessageCircleIcon,
  Share2Icon,
  ThumbsUpIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CommentsPanel } from "@/features/interactions/components/CommentsPanel";
import {
  useBookmarkPost,
  useReactToPost,
  useTrackPostShare,
  useTrackPostView,
} from "@/features/interactions/hooks/use-post-actions";
import { ContentState } from "@/features/posts/components/ContentState";
import { MarkdownContent } from "@/features/posts/components/MarkdownContent";
import { usePost } from "@/features/posts/hooks/use-posts";
import {
  getAuthorName,
  getPostDate,
} from "@/features/posts/lib/post-formatters";
import { useAppStore } from "@/stores/use-app-store";

export function PostDetailPage({ slug }: { slug: string }) {
  const post = usePost(slug);
  const user = useAppStore((state) => state.user);
  const postId = post.data?.id ?? "";
  const react = useReactToPost(postId);
  const bookmark = useBookmarkPost(postId);
  const share = useTrackPostShare(postId);
  const { mutate: trackView } = useTrackPostView(postId);

  useEffect(() => {
    if (postId) {
      trackView();
    }
  }, [postId, trackView]);

  if (post.isLoading) {
    return (
      <>
        <div className="mx-auto max-w-3xl py-16">
          <ContentState
            title="Loading article"
            description="Preparing the reading view."
          />
        </div>
      </>
    );
  }

  if (post.isError || !post.data) {
    return (
      <>
        <div className="mx-auto max-w-3xl py-16">
          <ContentState
            title="Article not found"
            description="The article may have moved, or the API is unavailable."
            actionLabel="Retry"
            onAction={() => void post.refetch()}
          />
        </div>
      </>
    );
  }

  return (
    <>
      <article className="mx-auto max-w-3xl py-10">
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {post.data.categories.map((category) => (
              <Badge key={category.id} variant="secondary">
                {category.name}
              </Badge>
            ))}
          </div>
          <h1 className="text-4xl leading-tight font-semibold md:text-5xl">
            {post.data.title}
          </h1>
          {post.data.excerpt ? (
            <p className="text-muted-foreground text-lg leading-8">
              {post.data.excerpt}
            </p>
          ) : null}
          <div className="text-muted-foreground flex flex-wrap items-center gap-3 text-sm">
            <span>{getAuthorName(post.data)}</span>
            <time dateTime={post.data.publishedAt ?? post.data.createdAt}>
              {getPostDate(post.data)}
            </time>
            <span>{post.data.readingTimeMinutes} min read</span>
          </div>
          <div className="from-primary/15 via-accent to-secondary aspect-16/8 rounded-lg bg-linear-to-br" />
          <div className="border-border flex flex-wrap items-center gap-2 border-y py-3">
            <Button
              disabled={!user || react.isPending}
              onClick={() => react.mutate("LIKE")}
              size="sm"
              type="button"
              variant="ghost"
            >
              <ThumbsUpIcon />
              React
            </Button>
            <Button
              disabled={!user || bookmark.isPending}
              onClick={() => bookmark.mutate()}
              size="sm"
              type="button"
              variant="ghost"
            >
              <BookmarkIcon />
              Save
            </Button>
            <Button
              disabled={share.isPending}
              onClick={() => share.mutate("article-detail")}
              size="sm"
              type="button"
              variant="ghost"
            >
              <Share2Icon />
              Share
            </Button>
            <Button size="sm" type="button" variant="ghost">
              <MessageCircleIcon />
              Comments
            </Button>
          </div>
        </div>

        <div className="mt-8">
          <MarkdownContent content={post.data.content ?? ""} />
        </div>

        <footer className="border-border mt-10 border-t pt-6">
          <div className="flex flex-wrap gap-2">
            {post.data.tags.map((tag) => (
              <Badge key={tag.id} variant="outline">
                #{tag.name}
              </Badge>
            ))}
          </div>
        </footer>
        <CommentsPanel postId={post.data.id} />
      </article>
    </>
  );
}
