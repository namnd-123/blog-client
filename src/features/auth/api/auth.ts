import { api } from "@/lib/api-client";
import type { RequestOptions } from "@/lib/api-client";
import { QUERY_KEY_ROOTS, QUERY_KEY_SEGMENTS } from "@/lib/query-keys";
import type {
  AuthAccessEntry,
  AuthSessionResponse,
  AuthUserResponse,
  ForgotPasswordInput,
  LoginInput,
  ProfileStats,
  ProfileInput,
  RegisterInput,
  RegisterResponse,
} from "@/features/auth/types/auth";
import type { User } from "@/types/common";

const AUTH_APP_KEY = "client";

export const authQueryKeys = {
  all: [QUERY_KEY_ROOTS.auth] as const,
  me: (accessToken: string | null) =>
    [...authQueryKeys.all, QUERY_KEY_SEGMENTS.me, accessToken] as const,
};

export const profileQueryKeys = {
  all: [QUERY_KEY_ROOTS.profile] as const,
  me: () => [...profileQueryKeys.all, QUERY_KEY_SEGMENTS.me] as const,
  stats: () => [...profileQueryKeys.all, "stats"] as const,
};

function toAccessLabel(entry: AuthAccessEntry) {
  if (typeof entry === "string") return entry;

  return (
    entry.name ??
    entry.role ??
    entry.key ??
    entry.code ??
    entry.slug ??
    entry.title ??
    String(entry.id ?? "unknown")
  );
}

function toAccessLabels(entries: AuthAccessEntry[] | undefined) {
  return entries?.map(toAccessLabel).filter(Boolean) ?? [];
}

export function toAppUser(user: AuthUserResponse): User {
  return {
    id: user.id,
    name: user.displayName ?? user.email.split("@")[0] ?? "User",
    email: user.email,
    avatarUrl: user.avatarUrl,
    bio: user.bio,
    roles: toAccessLabels(user.roles),
    permissions: toAccessLabels(user.permissions),
  };
}

export async function getCurrentUser(options?: RequestOptions) {
  const user = await api.get<AuthUserResponse>("/auth/me", options);
  return toAppUser(user);
}

export async function login(input: LoginInput) {
  const session = await api.post<AuthSessionResponse>(
    "/auth/login",
    { ...input, appKey: AUTH_APP_KEY },
    {
      skipAuthRefresh: true,
    }
  );
  return {
    ...session,
    user: toAppUser(session.user),
  };
}

export async function register(input: RegisterInput) {
  const session = await api.post<RegisterResponse>("/auth/register", input, {
    skipAuthRefresh: true,
  });
  return {
    ...session,
    user: session.user ? toAppUser(session.user) : null,
  };
}

export function forgotPassword(input: ForgotPasswordInput) {
  return api.post<{ sent: boolean }>("/auth/forgot-password", input, {
    skipAuthRefresh: true,
  });
}

export function logout() {
  return api.post<{ ok: boolean }>(
    "/auth/logout",
    {},
    { skipAuthRefresh: true }
  );
}

export async function getProfile(options?: RequestOptions) {
  const user = await api.get<AuthUserResponse>("/users/me", options);
  return toAppUser(user);
}

export function getProfileStats(options?: RequestOptions) {
  return api.get<ProfileStats>("/users/me/stats", options);
}

export async function updateProfile(input: ProfileInput) {
  const user = await api.patch<AuthUserResponse>("/users/me", input);
  return toAppUser(user);
}
