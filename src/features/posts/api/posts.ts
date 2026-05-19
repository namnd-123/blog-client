import {
  apiFetch,
  apiFetchResult,
  type RequestOptions,
} from "@/lib/api-client";
import { QUERY_KEY_ROOTS, QUERY_KEY_SEGMENTS } from "@/lib/query-keys";
import { toSearchParams } from "@/lib/url";
import type {
  ListPostsParams,
  PaginatedPosts,
  SearchPostsParams,
} from "@/features/posts/types/posts";
import type { BlogPost } from "@/types/blog";

export const postQueryKeys = {
  all: [QUERY_KEY_ROOTS.posts] as const,
  lists: () => [...postQueryKeys.all, QUERY_KEY_SEGMENTS.list] as const,
  list: (params: ListPostsParams = {}) =>
    [...postQueryKeys.lists(), params] as const,
  details: () => [...postQueryKeys.all, QUERY_KEY_SEGMENTS.detail] as const,
  detail: (slug: string) => [...postQueryKeys.details(), slug] as const,
  search: (params: SearchPostsParams = {}) =>
    [...postQueryKeys.all, QUERY_KEY_SEGMENTS.search, params] as const,
};

export async function listPosts(
  params: ListPostsParams = {},
  options?: RequestOptions
): Promise<PaginatedPosts> {
  const query = toSearchParams({
    page: params.page,
    limit: params.limit,
    category: params.category,
    tag: params.tag,
  });
  const result = await apiFetchResult<BlogPost[]>(`/posts${query}`, options);
  return { data: result.data, meta: result.meta };
}

export function getPostBySlug(slug: string, options?: RequestOptions) {
  return apiFetch<BlogPost>(`/posts/${encodeURIComponent(slug)}`, options);
}

export async function searchPosts(
  params: SearchPostsParams = {},
  options?: RequestOptions
): Promise<PaginatedPosts> {
  const query = toSearchParams({
    q: params.q,
    cursor: params.cursor,
    limit: params.limit,
  });
  const result = await apiFetchResult<BlogPost[]>(
    `/search/posts${query}`,
    options
  );
  return { data: result.data, meta: result.meta };
}
