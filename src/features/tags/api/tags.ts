import { apiFetch, type RequestOptions } from "@/lib/api-client";
import { QUERY_KEY_ROOTS, QUERY_KEY_SEGMENTS } from "@/lib/query-keys";
import type { Tag } from "@/features/tags/types/tags";

export const tagQueryKeys = {
  all: [QUERY_KEY_ROOTS.tags] as const,
  lists: () => [...tagQueryKeys.all, QUERY_KEY_SEGMENTS.list] as const,
};

export function listTags(options?: RequestOptions) {
  return apiFetch<Tag[]>("/tags", options);
}
