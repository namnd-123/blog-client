"use client";

import { configureApiClient } from "@/lib/api-client";
import { env } from "@/config/env";
import {
  clearRefreshTokenCookie,
  getRefreshTokenCookie,
  setRefreshTokenCookie,
} from "@/lib/refresh-token-cookie";
import { useAppStore } from "@/stores/use-app-store";
import type { AuthSessionResponse } from "@/features/auth/types/auth";

const BASE_URL = env.API_URL.replace(/\/$/, "");
const AUTH_APP_KEY = "client";

export async function refreshSession() {
  const { clearSession, setAccessToken, setUser } = useAppStore.getState();

  const response = await fetch(`${BASE_URL}/auth/refresh`, {
    body: JSON.stringify({
      appKey: AUTH_APP_KEY,
      refreshToken: getRefreshTokenCookie(),
    }),
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    method: "POST",
  });

  if (!response.ok) {
    clearSession();
    return null;
  }

  const payload = (await response.json()) as {
    data?: AuthSessionResponse | null;
    success?: boolean;
  };
  const session = payload.data;

  if (!session?.access_token) {
    clearSession();
    return null;
  }

  setAccessToken(session.access_token);

  if (session.refresh_token) {
    setRefreshTokenCookie(session.refresh_token);
  }

  if (session.user) {
    setUser({
      id: session.user.id,
      name:
        session.user.displayName ?? session.user.email.split("@")[0] ?? "User",
      email: session.user.email,
      avatarUrl: session.user.avatarUrl,
      bio: session.user.bio,
      roles: session.user.roles?.map((role) =>
        typeof role === "string"
          ? role
          : (role.name ?? role.role ?? String(role.id ?? "unknown"))
      ),
      permissions: session.user.permissions?.map((permission) =>
        typeof permission === "string"
          ? permission
          : (permission.name ??
            permission.key ??
            permission.code ??
            String(permission.id ?? "unknown"))
      ),
    });
  }

  return session.access_token;
}

export function configureBlogApiClient() {
  configureApiClient({
    getAccessToken: () => useAppStore.getState().accessToken,
    onUnauthorized: () => {
      clearRefreshTokenCookie();
      useAppStore.getState().clearSession();
    },
    refreshAccessToken: refreshSession,
  });
}
