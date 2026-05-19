"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createMyArticle,
  deleteMyArticle,
  getMyArticle,
  listMyArticles,
  publishMyArticle,
  studioQueryKeys,
  updateMyArticle,
} from "@/features/studio/api/studio";
import { profileQueryKeys } from "@/features/auth/api/auth";
import { postQueryKeys } from "@/features/posts/api/posts";
import type { ArticleSchema } from "@/features/studio/schemas/article-schema";
import type { StudioArticleParams } from "@/features/studio/types/studio";

function invalidateArticleSurfaces(
  queryClient: ReturnType<typeof useQueryClient>
) {
  void queryClient.invalidateQueries({ queryKey: studioQueryKeys.all });
  void queryClient.invalidateQueries({ queryKey: postQueryKeys.all });
  void queryClient.invalidateQueries({ queryKey: profileQueryKeys.all });
}

export function useMyArticles(params: StudioArticleParams = {}) {
  return useQuery({
    queryKey: studioQueryKeys.articles(params),
    queryFn: ({ signal }) => listMyArticles(params, { signal }),
  });
}

export function useMyArticle(id: string) {
  return useQuery({
    queryKey: studioQueryKeys.article(id),
    queryFn: ({ signal }) => getMyArticle(id, { signal }),
    enabled: Boolean(id),
  });
}

export function useCreateArticle() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: ArticleSchema) => createMyArticle(input),
    onSuccess: () => {
      invalidateArticleSurfaces(queryClient);
    },
  });
}

export function useUpdateArticle(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: ArticleSchema) => updateMyArticle(id, input),
    onSuccess: () => {
      invalidateArticleSurfaces(queryClient);
    },
  });
}

export function usePublishArticle() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => publishMyArticle(id),
    onSuccess: () => {
      invalidateArticleSurfaces(queryClient);
    },
  });
}

export function useDeleteArticle() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteMyArticle(id),
    onSuccess: () => {
      invalidateArticleSurfaces(queryClient);
    },
  });
}
