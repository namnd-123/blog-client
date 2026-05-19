import { describe, expect, it } from "vitest";
import { toSearchParams } from "@/lib/url";

describe("toSearchParams", () => {
  it("builds encoded query strings", () => {
    expect(
      toSearchParams({ page: 2, category: "api design", tag: "clean-code" })
    ).toBe("?page=2&category=api+design&tag=clean-code");
  });

  it("omits empty values", () => {
    expect(toSearchParams({ q: "", cursor: undefined, limit: 20 })).toBe(
      "?limit=20"
    );
  });
});
