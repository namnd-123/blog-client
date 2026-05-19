import { describe, expect, it } from "vitest";
import { commentSchema } from "@/features/interactions/schemas/comment-schema";

describe("commentSchema", () => {
  it("accepts a valid comment", () => {
    expect(commentSchema.safeParse({ content: "Great article." }).success).toBe(
      true
    );
  });

  it("rejects very short comments", () => {
    expect(commentSchema.safeParse({ content: "x" }).success).toBe(false);
  });
});
