import { apiFetch, type RequestOptions } from "@/lib/api-client";
import { QUERY_KEY_ROOTS, QUERY_KEY_SEGMENTS } from "@/lib/query-keys";
import type { Topic } from "@/features/topics/types/topics";

export const topicQueryKeys = {
  all: [QUERY_KEY_ROOTS.topics] as const,
  lists: () => [...topicQueryKeys.all, QUERY_KEY_SEGMENTS.list] as const,
};

export function listTopics(options?: RequestOptions) {
  return apiFetch<Topic[]>("/categories", options);
}
