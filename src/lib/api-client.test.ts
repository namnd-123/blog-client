import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  api,
  ApiError,
  apiFetch,
  apiFetchResult,
  configureApiClient,
} from "@/lib/api-client";

function mockFetch(
  status: number,
  body: unknown,
  options: { ok?: boolean } = {}
) {
  const ok = options.ok ?? (status >= 200 && status < 300);
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({
      ok,
      status,
      headers: new Headers({ "Content-Type": "application/json" }),
      text: () => Promise.resolve(JSON.stringify(body)),
      json: () => Promise.resolve(body),
    })
  );
}

describe("apiFetch", () => {
  afterEach(() => {
    configureApiClient({
      getAccessToken: undefined,
      onUnauthorized: undefined,
      refreshAccessToken: undefined,
    });
    vi.unstubAllGlobals();
  });

  it("returns parsed JSON on a successful response", async () => {
    mockFetch(200, { id: 1, name: "Alice" });
    const data = await apiFetch<{ id: number; name: string }>("/api/users/1");
    expect(data).toEqual({ id: 1, name: "Alice" });
  });

  it("does not set Content-Type for bodyless requests", async () => {
    mockFetch(200, {});
    await apiFetch("/api/test");
    const [, init] = (fetch as ReturnType<typeof vi.fn>).mock.calls[0] as [
      string,
      RequestInit,
    ];
    expect((init.headers as Headers).has("Content-Type")).toBe(false);
  });

  it("sets Content-Type for JSON requests", async () => {
    mockFetch(200, {});
    await apiFetch("/api/test", {
      method: "POST",
      body: JSON.stringify({ name: "thing" }),
    });
    const [, init] = (fetch as ReturnType<typeof vi.fn>).mock.calls[0] as [
      string,
      RequestInit,
    ];
    expect((init.headers as Headers).get("Content-Type")).toBe(
      "application/json"
    );
  });

  it("unwraps blog API response envelopes", async () => {
    mockFetch(200, {
      success: true,
      data: { id: 1, title: "Designing APIs That Age Well" },
      meta: { page: 1 },
    });

    const data = await apiFetch<{ id: number; title: string }>("/posts/1");
    expect(data).toEqual({ id: 1, title: "Designing APIs That Age Well" });
  });

  it("can return envelope metadata when requested", async () => {
    mockFetch(200, {
      success: true,
      data: [{ id: 1 }],
      meta: { page: 1, total: 1 },
    });

    const result = await apiFetchResult<Array<{ id: number }>>("/posts");
    expect(result).toEqual({
      data: [{ id: 1 }],
      meta: { page: 1, total: 1 },
    });
  });

  it("adds bearer token from the configured token provider", async () => {
    configureApiClient({ getAccessToken: () => "access-token" });
    mockFetch(200, {});

    await apiFetch("/auth/me");
    const [, init] = (fetch as ReturnType<typeof vi.fn>).mock.calls[0] as [
      string,
      RequestInit,
    ];
    expect((init.headers as Headers).get("Authorization")).toBe(
      "Bearer access-token"
    );
  });

  it("does not set JSON Content-Type for FormData uploads", async () => {
    mockFetch(200, {});
    const body = new FormData();
    body.append("file", new Blob(["image"]), "cover.png");

    await apiFetch("/media/upload", { method: "POST", body });
    const [, init] = (fetch as ReturnType<typeof vi.fn>).mock.calls[0] as [
      string,
      RequestInit,
    ];
    expect((init.headers as Headers).has("Content-Type")).toBe(false);
  });

  it("preserves caller cancellation while applying its own timeout signal", async () => {
    const source = new AbortController();
    mockFetch(200, {});

    await apiFetch("/api/test", { signal: source.signal });
    const [, init] = (fetch as ReturnType<typeof vi.fn>).mock.calls[0] as [
      string,
      RequestInit,
    ];

    const fetchSignal = init.signal as AbortSignal;
    expect(fetchSignal).not.toBe(source.signal);
    expect(fetchSignal.aborted).toBe(false);

    source.abort("cancelled");

    expect(fetchSignal.aborted).toBe(true);
    expect(fetchSignal.reason).toBe("cancelled");
  });

  it("throws ApiError with the response status on failure", async () => {
    mockFetch(404, "Not Found", { ok: false });
    await expect(apiFetch("/api/missing")).rejects.toBeInstanceOf(ApiError);
    await expect(apiFetch("/api/missing")).rejects.toMatchObject({
      status: 404,
    });
  });

  it("throws ApiError with status 500 on server error", async () => {
    mockFetch(500, "Internal Server Error", { ok: false });
    const error = await apiFetch("/api/broken").catch((e: unknown) => e);
    expect(error).toBeInstanceOf(ApiError);
    expect((error as ApiError).status).toBe(500);
  });

  it("calls the unauthorized handler on 401", async () => {
    const onUnauthorized = vi.fn();
    configureApiClient({ onUnauthorized });
    mockFetch(401, "Unauthorized", { ok: false });

    await expect(apiFetch("/api/private")).rejects.toMatchObject({
      status: 401,
    });
    expect(onUnauthorized).toHaveBeenCalledOnce();

    configureApiClient({ onUnauthorized: undefined });
  });

  it("refreshes the access token once and retries a 401 request", async () => {
    let token = "stale-token";
    const refreshAccessToken = vi.fn().mockImplementation(() => {
      token = "fresh-token";
      return Promise.resolve(token);
    });
    configureApiClient({
      getAccessToken: () => token,
      refreshAccessToken,
    });
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValueOnce({
          ok: false,
          status: 401,
          headers: new Headers({ "Content-Type": "application/json" }),
          json: () => Promise.resolve({ message: "Expired" }),
          text: () => Promise.resolve(JSON.stringify({ message: "Expired" })),
        })
        .mockResolvedValueOnce({
          ok: true,
          status: 200,
          headers: new Headers({ "Content-Type": "application/json" }),
          json: () => Promise.resolve({ ok: true }),
          text: () => Promise.resolve(JSON.stringify({ ok: true })),
        })
    );

    await expect(apiFetch("/api/private")).resolves.toEqual({ ok: true });

    expect(refreshAccessToken).toHaveBeenCalledOnce();
    expect(fetch).toHaveBeenCalledTimes(2);
    const [, retryInit] = (fetch as ReturnType<typeof vi.fn>).mock.calls[1] as [
      string,
      RequestInit,
    ];
    expect((retryInit.headers as Headers).get("Authorization")).toBe(
      "Bearer fresh-token"
    );
  });

  it("does not refresh requests that opt out of auth refresh", async () => {
    const refreshAccessToken = vi.fn();
    const onUnauthorized = vi.fn();
    configureApiClient({ onUnauthorized, refreshAccessToken });
    mockFetch(401, "Unauthorized", { ok: false });

    await expect(
      apiFetch("/auth/login", { skipAuthRefresh: true })
    ).rejects.toMatchObject({ status: 401 });

    expect(refreshAccessToken).not.toHaveBeenCalled();
    expect(onUnauthorized).toHaveBeenCalledOnce();
  });

  it("returns undefined for 204 No Content", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        status: 204,
        headers: new Headers(),
        json: vi.fn(),
        text: vi.fn(),
      })
    );
    const result = await apiFetch("/api/delete");
    expect(result).toBeUndefined();
  });
});

describe("api helpers", () => {
  beforeEach(() => {
    mockFetch(200, { ok: true });
  });

  afterEach(() => {
    configureApiClient({
      getAccessToken: undefined,
      onUnauthorized: undefined,
      refreshAccessToken: undefined,
    });
    vi.unstubAllGlobals();
  });

  it("api.get sends GET request", async () => {
    await api.get("/api/items");
    const [, init] = (fetch as ReturnType<typeof vi.fn>).mock.calls[0] as [
      string,
      RequestInit,
    ];
    expect(init.method).toBe("GET");
  });

  it("api.post sends POST with stringified body", async () => {
    await api.post("/api/items", { name: "thing" });
    const [, init] = (fetch as ReturnType<typeof vi.fn>).mock.calls[0] as [
      string,
      RequestInit,
    ];
    expect(init.method).toBe("POST");
    expect(init.body).toBe(JSON.stringify({ name: "thing" }));
  });

  it("api.delete sends DELETE request", async () => {
    await api.delete("/api/items/1");
    const [, init] = (fetch as ReturnType<typeof vi.fn>).mock.calls[0] as [
      string,
      RequestInit,
    ];
    expect(init.method).toBe("DELETE");
  });
});
