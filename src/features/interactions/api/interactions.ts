import { api, type RequestOptions } from "@/lib/api-client";
import { QUERY_KEY_ROOTS, QUERY_KEY_SEGMENTS } from "@/lib/query-keys";
import { toSearchParams } from "@/lib/url";
import type {
  Comment,
  ReactionType,
  ReportInput,
} from "@/features/interactions/types/interactions";

export const interactionQueryKeys = {
  all: [QUERY_KEY_ROOTS.interactions] as const,
  comments: (postId: string) =>
    [...interactionQueryKeys.all, QUERY_KEY_SEGMENTS.comments, postId] as const,
};

export function listComments(postId: string, options?: RequestOptions) {
  return api.get<Comment[]>(`/posts/${postId}/comments`, options);
}

export function createComment(postId: string, input: { content: string }) {
  return api.post<Comment>(`/posts/${postId}/comments`, input);
}

export function updateComment(commentId: string, input: { content: string }) {
  return api.patch<Comment>(`/comments/${commentId}`, input);
}

export function deleteComment(commentId: string) {
  return api.delete<Comment>(`/comments/${commentId}`);
}

export function reactToPost(postId: string, type: ReactionType = "LIKE") {
  return api.post(`/posts/${postId}/reactions`, { type });
}

export function removePostReaction(postId: string) {
  return api.delete(`/posts/${postId}/reactions`);
}

export function bookmarkPost(postId: string) {
  return api.post(`/posts/${postId}/bookmark`, {});
}

export function removePostBookmark(postId: string) {
  return api.delete(`/posts/${postId}/bookmark`);
}

export function trackPostView(postId: string) {
  return api.post(`/posts/${postId}/views`, {});
}

export function trackPostShare(postId: string, channel = "copy-link") {
  const query = toSearchParams({ channel });
  return api.post(`/posts/${postId}/shares${query}`, {});
}

export function reportTarget(input: ReportInput) {
  return api.post("/reports", input);
}
