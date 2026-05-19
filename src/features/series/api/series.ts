import { apiFetch, type RequestOptions } from "@/lib/api-client";
import { QUERY_KEY_ROOTS, QUERY_KEY_SEGMENTS } from "@/lib/query-keys";
import type { BlogSeries } from "@/features/series/types/series";

export const seriesQueryKeys = {
  all: [QUERY_KEY_ROOTS.series] as const,
  lists: () => [...seriesQueryKeys.all, QUERY_KEY_SEGMENTS.list] as const,
  details: () => [...seriesQueryKeys.all, QUERY_KEY_SEGMENTS.detail] as const,
  detail: (slug: string) => [...seriesQueryKeys.details(), slug] as const,
};

export function listSeries(options?: RequestOptions) {
  return apiFetch<BlogSeries[]>("/series", options);
}

export function getSeriesBySlug(slug: string, options?: RequestOptions) {
  return apiFetch<BlogSeries>(`/series/${encodeURIComponent(slug)}`, options);
}
