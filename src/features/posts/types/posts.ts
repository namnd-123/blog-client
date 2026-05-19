import type { PaginatedBlogPosts } from "@/types/blog";

export type ListPostsParams = {
  page?: number;
  limit?: number;
  category?: string;
  tag?: string;
};

export type SearchPostsParams = {
  q?: string;
  cursor?: string;
  limit?: number;
};

export type PaginatedPosts = PaginatedBlogPosts;
