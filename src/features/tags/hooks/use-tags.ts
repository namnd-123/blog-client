"use client";

import { useQuery } from "@tanstack/react-query";
import { listTags, tagQueryKeys } from "@/features/tags/api/tags";

export function useTags() {
  return useQuery({
    queryKey: tagQueryKeys.lists(),
    queryFn: ({ signal }) => listTags({ signal }),
  });
}
