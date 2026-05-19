import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { storage } from "@/lib/storage";

describe("storage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("set and get a value with versioned key", () => {
    storage.set("token", "abc123");
    expect(localStorage.getItem("token:v1")).toBe("abc123");
    expect(storage.get("token")).toBe("abc123");
  });

  it("returns null for a key that does not exist", () => {
    expect(storage.get("missing")).toBeNull();
  });

  it("removes a value by key", () => {
    storage.set("foo", "bar");
    storage.remove("foo");
    expect(storage.get("foo")).toBeNull();
  });

  it("returns null when getItem throws", () => {
    vi.spyOn(localStorage, "getItem").mockImplementation(() => {
      throw new Error("storage unavailable");
    });
    expect(storage.get("any")).toBeNull();
  });

  it("silently ignores errors on set", () => {
    vi.spyOn(localStorage, "setItem").mockImplementation(() => {
      throw new Error("quota exceeded");
    });
    expect(() => storage.set("key", "value")).not.toThrow();
  });

  it("silently ignores errors on remove", () => {
    vi.spyOn(localStorage, "removeItem").mockImplementation(() => {
      throw new Error("storage unavailable");
    });
    expect(() => storage.remove("key")).not.toThrow();
  });
});
