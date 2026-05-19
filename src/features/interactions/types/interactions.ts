import type { BlogAuthor } from "@/types/blog";

export const REACTION_TYPES = ["LIKE", "LOVE", "CLAP"] as const;

export type ReactionType = (typeof REACTION_TYPES)[number];

export const REPORT_TARGET_TYPES = ["POST", "COMMENT", "USER"] as const;

export type ReportTargetType = (typeof REPORT_TARGET_TYPES)[number];

export type Comment = {
  id: string;
  postId: string;
  authorId: string;
  parentId: string | null;
  content: string;
  createdAt: string;
  updatedAt: string;
  author: BlogAuthor;
  children?: Comment[];
};

export type ReportInput = {
  targetType: ReportTargetType;
  targetId: string;
  reason: string;
};
