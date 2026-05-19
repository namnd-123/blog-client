"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createComment,
  interactionQueryKeys,
  listComments,
} from "@/features/interactions/api/interactions";

export function useComments(postId: string) {
  return useQuery({
    queryKey: interactionQueryKeys.comments(postId),
    queryFn: ({ signal }) => listComments(postId, { signal }),
    enabled: Boolean(postId),
  });
}

export function useCreateComment(postId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: { content: string }) => createComment(postId, input),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: interactionQueryKeys.comments(postId),
      });
    },
  });
}
