import type { ArticleStatus, BlogMediaType } from "@/types/blog";

export type StudioArticleParams = {
  page?: number;
  limit?: number;
  q?: string;
  status?: ArticleStatus | "ALL";
};

export type ArticleInput = {
  title: string;
  slug?: string;
  excerpt?: string;
  content: string;
  status?: ArticleStatus;
  featured?: boolean;
  pinned?: boolean;
  categoryIds?: string[];
  tagIds?: string[];
  coverImageId?: string;
};

export type UploadMediaInput = {
  file: File;
  type?: BlogMediaType;
  altText?: string;
};
