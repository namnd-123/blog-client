"use client";

import { useQuery } from "@tanstack/react-query";
import {
  getPostBySlug,
  listPosts,
  postQueryKeys,
  searchPosts,
} from "@/features/posts/api/posts";
import type {
  ListPostsParams,
  PaginatedPosts,
  SearchPostsParams,
} from "@/features/posts/types/posts";
import type { BlogPost } from "@/types/blog";

export function usePosts(params: ListPostsParams = {}) {
  return useQuery<PaginatedPosts>({
    queryKey: postQueryKeys.list(params),
    queryFn: ({ signal }) => listPosts(params, { signal }),
  });
}

export function usePost(slug: string) {
  return useQuery<BlogPost>({
    queryKey: postQueryKeys.detail(slug),
    queryFn: ({ signal }) => getPostBySlug(slug, { signal }),
    enabled: Boolean(slug),
  });
}

export function useSearchPosts(params: SearchPostsParams = {}) {
  return useQuery<PaginatedPosts>({
    queryKey: postQueryKeys.search(params),
    queryFn: ({ signal }) => searchPosts(params, { signal }),
  });
}
