"use client";

import { useQuery } from "@tanstack/react-query";
import { listTopics, topicQueryKeys } from "@/features/topics/api/topics";

export function useTopics() {
  return useQuery({
    queryKey: topicQueryKeys.lists(),
    queryFn: ({ signal }) => listTopics({ signal }),
  });
}
