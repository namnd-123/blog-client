import {
  api,
  apiFetch,
  apiFetchResult,
  type RequestOptions,
} from "@/lib/api-client";
import { QUERY_KEY_ROOTS, QUERY_KEY_SEGMENTS } from "@/lib/query-keys";
import { toSearchParams } from "@/lib/url";
import type {
  ArticleInput,
  StudioArticleParams,
  UploadMediaInput,
} from "@/features/studio/types/studio";
import type { BlogMedia, BlogPost } from "@/types/blog";
import type { PaginatedResult } from "@/types/api";

export const studioQueryKeys = {
  all: [QUERY_KEY_ROOTS.studio] as const,
  articles: (params: StudioArticleParams = {}) =>
    [...studioQueryKeys.all, QUERY_KEY_SEGMENTS.articles, params] as const,
  article: (id: string) =>
    [...studioQueryKeys.all, QUERY_KEY_SEGMENTS.article, id] as const,
};

export async function listMyArticles(
  params: StudioArticleParams = {},
  options?: RequestOptions
): Promise<PaginatedResult<BlogPost>> {
  const query = toSearchParams({
    limit: params.limit,
    page: params.page,
    q: params.q,
    status: params.status === "ALL" ? undefined : params.status,
  });
  const result = await apiFetchResult<BlogPost[]>(`/me/posts${query}`, options);
  return { data: result.data, meta: result.meta };
}

export function getMyArticle(id: string, options?: RequestOptions) {
  return api.get<BlogPost>(`/me/posts/${id}`, options);
}

export function createMyArticle(input: ArticleInput) {
  return api.post<BlogPost>("/me/posts", input);
}

export function updateMyArticle(id: string, input: Partial<ArticleInput>) {
  return api.patch<BlogPost>(`/me/posts/${id}`, input);
}

export function publishMyArticle(id: string) {
  return api.patch<BlogPost>(`/me/posts/${id}/publish`, {});
}

export function deleteMyArticle(id: string) {
  return api.delete<BlogPost>(`/me/posts/${id}`);
}

export function uploadMedia(input: UploadMediaInput) {
  const body = new FormData();
  body.set("file", input.file);
  if (input.type) body.set("type", input.type);
  if (input.altText) body.set("altText", input.altText);
  return apiFetch<BlogMedia>("/media/upload", { method: "POST", body });
}
