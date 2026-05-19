import { env } from "@/config/env";

const BASE_URL = env.API_URL.replace(/\/$/, "");

type ApiClientConfig = {
  getAccessToken?: () => Promise<string | null> | string | null;
  onUnauthorized?: () => void | Promise<void>;
  refreshAccessToken?: () => Promise<string | null>;
};

const config: ApiClientConfig = {};

export function configureApiClient(options: ApiClientConfig) {
  Object.assign(config, options);
}

// ---------------------------------------------------------------------------
// ApiError — carries HTTP status so callers can distinguish 401 / 403 / 404
// ---------------------------------------------------------------------------
export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
    public readonly details?: unknown
  ) {
    super(message);
    this.name = "ApiError";
  }
}

// ---------------------------------------------------------------------------
// RequestOptions — extends native RequestInit with optional timeout
// ---------------------------------------------------------------------------
export type RequestOptions = RequestInit & {
  /** Do not attempt token refresh on 401. Used by auth endpoints. */
  skipAuthRefresh?: boolean;
  /** Abort the request after N milliseconds. Default: 10_000 */
  timeout?: number;
};

export type ApiMeta = Record<string, unknown> | null;

export type ApiEnvelope<T> = {
  success: boolean;
  data: T | null;
  meta: ApiMeta;
  error?: {
    code?: string;
    message?: string;
    details?: unknown;
  };
};

export type ApiResult<T> = {
  data: T;
  meta: ApiMeta;
};

const isFormDataBody = (body: BodyInit | null | undefined) =>
  typeof FormData !== "undefined" && body instanceof FormData;

const isApiEnvelope = <T>(payload: unknown): payload is ApiEnvelope<T> => {
  if (!payload || typeof payload !== "object") return false;
  return "success" in payload && "data" in payload && "meta" in payload;
};

function createTimeoutSignal(timeout: number) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort(new DOMException("Request timed out.", "TimeoutError"));
  }, timeout);

  return {
    signal: controller.signal,
    clear: () => clearTimeout(timeoutId),
  };
}

function mergeAbortSignals(signals: AbortSignal[]) {
  const controller = new AbortController();

  const abort = (signal: AbortSignal) => {
    if (!controller.signal.aborted) {
      controller.abort(signal.reason);
    }
  };

  for (const signal of signals) {
    if (signal.aborted) {
      abort(signal);
      break;
    }

    signal.addEventListener("abort", () => abort(signal), { once: true });
  }

  return controller.signal;
}

async function createHeaders(init: RequestInit): Promise<Headers> {
  const headers = new Headers(init.headers);
  const token = await config.getAccessToken?.();

  if (init.body && !isFormDataBody(init.body) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  if (token && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  return headers;
}

let refreshPromise: Promise<string | null> | null = null;

async function refreshAccessToken() {
  if (!config.refreshAccessToken) return null;

  refreshPromise ??= config.refreshAccessToken().finally(() => {
    refreshPromise = null;
  });

  return refreshPromise;
}

async function parseResponseBody(response: Response) {
  const contentType = response.headers.get("Content-Type");
  if (contentType?.includes("application/json")) {
    return response.json();
  }

  const text = await response.text();
  if (!text) return null;

  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

function resolveErrorMessage(payload: unknown, fallback: string) {
  if (isApiEnvelope(payload)) {
    return payload.error?.message ?? fallback;
  }

  if (payload && typeof payload === "object" && "message" in payload) {
    const message = (payload as { message?: unknown }).message;
    return typeof message === "string" ? message : fallback;
  }

  return typeof payload === "string" ? payload : fallback;
}

async function request<T = unknown>(
  path: string,
  options: RequestOptions = {}
): Promise<ApiResult<T>> {
  const {
    signal: requestSignal,
    skipAuthRefresh = false,
    timeout = 300_000,
    ...init
  } = options;

  const execute = async () => {
    const timeoutSignal = createTimeoutSignal(timeout);
    const headers = await createHeaders(init);
    const signal = requestSignal
      ? mergeAbortSignals([requestSignal, timeoutSignal.signal])
      : timeoutSignal.signal;

    return fetch(`${BASE_URL}${path}`, {
      ...init,
      credentials: "include",
      headers,
      signal,
    }).finally(timeoutSignal.clear);
  };

  let response = await execute();

  if (response.status === 401 && !skipAuthRefresh) {
    const refreshedToken = await refreshAccessToken();

    if (refreshedToken) {
      response = await execute();
    }
  }

  if (response.status === 204) return { data: undefined as T, meta: null };

  const payload = await parseResponseBody(response);

  if (!response.ok) {
    const message = resolveErrorMessage(payload, `HTTP ${response.status}`);

    if (response.status === 401) {
      await config.onUnauthorized?.();
    }

    throw new ApiError(response.status, message, payload);
  }

  if (isApiEnvelope<T>(payload)) {
    if (!payload.success) {
      throw new ApiError(
        200,
        payload.error?.message ?? "API request failed",
        payload.error
      );
    }

    return { data: payload.data as T, meta: payload.meta };
  }

  return { data: payload as T, meta: null };
}

export async function apiFetch<T = unknown>(
  path: string,
  options: RequestOptions = {}
): Promise<T> {
  const result = await request<T>(path, options);
  return result?.data;
}

export async function apiFetchResult<T = unknown>(
  path: string,
  options: RequestOptions = {}
): Promise<ApiResult<T>> {
  return request<T>(path, options);
}

export const api = {
  get: <T>(path: string, options?: RequestOptions) =>
    apiFetch<T>(path, { method: "GET", ...options }),

  post: <T>(path: string, body: unknown, options?: RequestOptions) =>
    apiFetch<T>(path, {
      method: "POST",
      body: JSON.stringify(body),
      ...options,
    }),

  put: <T>(path: string, body: unknown, options?: RequestOptions) =>
    apiFetch<T>(path, {
      method: "PUT",
      body: JSON.stringify(body),
      ...options,
    }),

  patch: <T>(path: string, body: unknown, options?: RequestOptions) =>
    apiFetch<T>(path, {
      method: "PATCH",
      body: JSON.stringify(body),
      ...options,
    }),

  delete: <T>(path: string, options?: RequestOptions) =>
    apiFetch<T>(path, { method: "DELETE", ...options }),
};
