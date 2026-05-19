import { describe, expect, it } from "vitest";
import { articleSchema } from "@/features/studio/schemas/article-schema";
import { ARTICLE_STATUS } from "@/types/blog";

describe("articleSchema", () => {
  it("accepts a valid draft article", () => {
    expect(
      articleSchema.safeParse({
        content: "This is a long enough markdown article body.",
        status: ARTICLE_STATUS.draft,
        title: "Designing APIs",
      }).success
    ).toBe(true);
  });

  it("rejects short content", () => {
    expect(
      articleSchema.safeParse({
        content: "Too short",
        status: ARTICLE_STATUS.draft,
        title: "Designing APIs",
      }).success
    ).toBe(false);
  });
});
