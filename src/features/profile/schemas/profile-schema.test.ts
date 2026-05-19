import { describe, expect, it } from "vitest";
import { profileSchema } from "@/features/profile/schemas/profile-schema";

describe("profileSchema", () => {
  it("accepts a valid profile", () => {
    expect(
      profileSchema.safeParse({
        avatarUrl: "https://example.com/avatar.png",
        bio: "Writing about software.",
        displayName: "Nam Nguyen",
      }).success
    ).toBe(true);
  });

  it("rejects invalid avatar URLs", () => {
    expect(
      profileSchema.safeParse({
        avatarUrl: "not-a-url",
        displayName: "Nam Nguyen",
      }).success
    ).toBe(false);
  });
});
