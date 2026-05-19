"use client";

import { useMutation } from "@tanstack/react-query";
import {
  bookmarkPost,
  reactToPost,
  removePostBookmark,
  removePostReaction,
  reportTarget,
  trackPostShare,
  trackPostView,
} from "@/features/interactions/api/interactions";
import type {
  ReactionType,
  ReportInput,
} from "@/features/interactions/types/interactions";

export function useReactToPost(postId: string) {
  return useMutation({
    mutationFn: (type: ReactionType = "LIKE") => reactToPost(postId, type),
  });
}

export function useRemovePostReaction(postId: string) {
  return useMutation({
    mutationFn: () => removePostReaction(postId),
  });
}

export function useBookmarkPost(postId: string) {
  return useMutation({
    mutationFn: () => bookmarkPost(postId),
  });
}

export function useRemovePostBookmark(postId: string) {
  return useMutation({
    mutationFn: () => removePostBookmark(postId),
  });
}

export function useTrackPostView(postId: string) {
  return useMutation({
    mutationFn: () => trackPostView(postId),
  });
}

export function useTrackPostShare(postId: string) {
  return useMutation({
    mutationFn: (channel?: string) => trackPostShare(postId, channel),
  });
}

export function useReportTarget() {
  return useMutation({
    mutationFn: (input: ReportInput) => reportTarget(input),
  });
}
