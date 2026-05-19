import type { BlogPost } from "@/types/blog";

function firstNumber(...values: Array<number | null | undefined>) {
  return values.find((value) => typeof value === "number") ?? 0;
}

export function getArticleViews(article: BlogPost) {
  return firstNumber(
    article.viewCount,
    article.viewsCount,
    article._count?.views
  );
}

export function getArticleLikes(article: BlogPost) {
  return firstNumber(
    article.likeCount,
    article.likesCount,
    article.reactionCount,
    article.reactionsCount,
    article._count?.reactions
  );
}

export function getArticleShares(article: BlogPost) {
  return firstNumber(
    article.shareCount,
    article.sharesCount,
    article._count?.shares
  );
}

export function getArticleComments(article: BlogPost) {
  return firstNumber(
    article.commentCount,
    article.commentsCount,
    article._count?.comments
  );
}

export function summarizeArticles(articles: BlogPost[]) {
  return articles.reduce(
    (summary, article) => ({
      articles: summary.articles + 1,
      comments: summary.comments + getArticleComments(article),
      likes: summary.likes + getArticleLikes(article),
      published: summary.published + (article.status === "PUBLISHED" ? 1 : 0),
      shares: summary.shares + getArticleShares(article),
      views: summary.views + getArticleViews(article),
    }),
    {
      articles: 0,
      comments: 0,
      likes: 0,
      published: 0,
      shares: 0,
      views: 0,
    }
  );
}
