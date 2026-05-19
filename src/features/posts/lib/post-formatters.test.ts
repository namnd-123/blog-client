import { describe, expect, it } from "vitest";
import {
  getAuthorName,
  getPostHref,
  getPostSummary,
} from "@/features/posts/lib/post-formatters";

describe("post formatters", () => {
  it("uses display name when present", () => {
    expect(
      getAuthorName({
        author: {
          id: "1",
          displayName: "Nam Nguyen",
          email: "nam@example.com",
          avatarUrl: null,
        },
      })
    ).toBe("Nam Nguyen");
  });

  it("falls back to the email prefix", () => {
    expect(
      getAuthorName({
        author: {
          id: "1",
          displayName: null,
          email: "writer@example.com",
          avatarUrl: null,
        },
      })
    ).toBe("writer");
  });

  it("builds public blog hrefs", () => {
    expect(getPostHref({ slug: "designing-apis" })).toBe(
      "/blog/designing-apis"
    );
  });

  it("prefers excerpt for summaries", () => {
    expect(
      getPostSummary({ excerpt: "Short summary", content: "# Title" })
    ).toBe("Short summary");
  });
});
