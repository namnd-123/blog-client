import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { useLocalStorage } from "@/hooks/use-local-storage";

const KEY = "test-key";

describe("useLocalStorage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("returns the initial value when storage is empty", () => {
    const { result } = renderHook(() => useLocalStorage(KEY, "default"));
    expect(result.current[0]).toBe("default");
  });

  it("persists and reads a value from localStorage", () => {
    const { result } = renderHook(() => useLocalStorage(KEY, ""));

    act(() => {
      result.current[1]("hello");
    });

    expect(result.current[0]).toBe("hello");
    expect(localStorage.getItem(`${KEY}:v1`)).toBe(JSON.stringify("hello"));
  });

  it("reads a pre-existing value from localStorage on mount", () => {
    localStorage.setItem(`${KEY}:v1`, JSON.stringify("pre-existing"));
    const { result } = renderHook(() => useLocalStorage(KEY, "default"));
    expect(result.current[0]).toBe("pre-existing");
  });

  it("falls back to initialValue when stored JSON is malformed", () => {
    localStorage.setItem(`${KEY}:v1`, "not-valid-json{{{");
    const { result } = renderHook(() => useLocalStorage(KEY, 42));
    expect(result.current[0]).toBe(42);
  });

  it("returns the initial value when getItem throws (e.g. private browsing)", () => {
    vi.spyOn(localStorage, "getItem").mockImplementation(() => {
      throw new Error("storage unavailable");
    });
    const { result } = renderHook(() => useLocalStorage(KEY, "fallback"));
    expect(result.current[0]).toBe("fallback");
  });
});
