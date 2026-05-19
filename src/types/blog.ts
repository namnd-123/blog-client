import type { PaginatedResult } from "@/types/api";

export const ARTICLE_STATUS = {
  archived: "ARCHIVED",
  draft: "DRAFT",
  private: "PRIVATE",
  published: "PUBLISHED",
  unlisted: "UNLISTED",
} as const;

export const ARTICLE_STATUSES = [
  ARTICLE_STATUS.draft,
  ARTICLE_STATUS.published,
  ARTICLE_STATUS.private,
  ARTICLE_STATUS.unlisted,
  ARTICLE_STATUS.archived,
] as const;

export type ArticleStatus = (typeof ARTICLE_STATUSES)[number];

export const BLOG_MEDIA_TYPE = {
  avatar: "AVATAR",
  other: "OTHER",
  postCover: "POST_COVER",
  postImage: "POST_IMAGE",
} as const;

export const BLOG_MEDIA_TYPES = [
  BLOG_MEDIA_TYPE.avatar,
  BLOG_MEDIA_TYPE.postCover,
  BLOG_MEDIA_TYPE.postImage,
  BLOG_MEDIA_TYPE.other,
] as const;

export type BlogMediaType = (typeof BLOG_MEDIA_TYPES)[number];

export type BlogAuthor = {
  id: string;
  displayName: string | null;
  email: string;
  avatarUrl: string | null;
  bio?: string | null;
};

export type BlogTaxonomy = {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
};

export type BlogMedia = {
  id: string;
  url: string;
  altText: string | null;
};

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content?: string;
  contentFormat: string;
  status?: ArticleStatus;
  readingTimeMinutes: number;
  featured: boolean;
  pinned: boolean;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
  author: BlogAuthor;
  coverImage: BlogMedia | null;
  categories: BlogTaxonomy[];
  tags: BlogTaxonomy[];
  toc?: unknown;
  viewCount?: number | null;
  viewsCount?: number | null;
  likeCount?: number | null;
  likesCount?: number | null;
  reactionCount?: number | null;
  reactionsCount?: number | null;
  shareCount?: number | null;
  sharesCount?: number | null;
  commentCount?: number | null;
  commentsCount?: number | null;
  _count?: {
    comments?: number;
    reactions?: number;
    bookmarks?: number;
    shares?: number;
    views?: number;
  };
};

export type PaginatedBlogPosts = PaginatedResult<BlogPost>;
