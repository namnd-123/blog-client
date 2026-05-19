const REFRESH_TOKEN_COOKIE = "blog_refresh_token";
const REFRESH_TOKEN_MAX_AGE_SECONDS = 60 * 60 * 24 * 30;

export function getRefreshTokenCookie() {
  if (typeof document === "undefined") return null;

  return (
    document.cookie
      .split(";")
      .map((cookie) => cookie.trim())
      .find((cookie) => cookie.startsWith(`${REFRESH_TOKEN_COOKIE}=`))
      ?.slice(REFRESH_TOKEN_COOKIE.length + 1) ?? null
  );
}

export function setRefreshTokenCookie(refreshToken: string) {
  if (typeof document === "undefined") return;

  document.cookie = `${REFRESH_TOKEN_COOKIE}=${encodeURIComponent(
    refreshToken
  )}; path=/; max-age=${REFRESH_TOKEN_MAX_AGE_SECONDS}; SameSite=Lax`;
}

export function clearRefreshTokenCookie() {
  if (typeof document === "undefined") return;

  document.cookie = `${REFRESH_TOKEN_COOKIE}=; path=/; max-age=0; SameSite=Lax`;
}
