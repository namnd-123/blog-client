import type { BlogPost } from "@/types/blog";

export type SeriesPost = {
  seriesId: string;
  postId: string;
  sortOrder: number;
  post: BlogPost;
};

export type BlogSeries = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  posts: SeriesPost[];
};
