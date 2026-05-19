import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * PRIVATE_ROUTES — paths that require authentication.
 * Add or remove routes as needed for your project.
 */
const PRIVATE_ROUTES = ["/me", "/studio"];

/**
 * AUTH_ROUTES — paths that should redirect to home when already authenticated.
 */
const AUTH_ROUTES = ["/login", "/register", "/forgot-password"];
const REFRESH_TOKEN_COOKIE = "blog_refresh_token";

/**
 * isAuthenticated — determine whether the incoming request carries a valid session.
 *
 * Replace the body of this function with the strategy that matches your backend:
 *
 * Strategy A — HttpOnly refresh cookie (recommended for SSR/proxy):
 *   return request.cookies.has("blog_refresh_token");
 *
 * Strategy B — Signed JWT in cookie (verify on edge):
 *   const token = request.cookies.get("access_token")?.value;
 *   if (!token) return false;
 *   // lightweight verify — avoid heavy crypto libs on Edge runtime
 *   const [, payload] = token.split(".");
 *   const { exp } = JSON.parse(atob(payload));
 *   return Date.now() < exp * 1000;
 *
 * Strategy C — NextAuth / Auth.js session cookie:
 *   import { auth } from "@/auth";
 *   const session = await auth();
 *   return Boolean(session?.user);
 *
 * Strategy D — Custom session token in header (API-only):
 *   return request.headers.has("x-session-token");
 */
function isAuthenticated(request: NextRequest): boolean {
  return request.cookies.has(REFRESH_TOKEN_COOKIE);
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const authenticated = isAuthenticated(request);

  const isPrivate = PRIVATE_ROUTES.some((route) => pathname.startsWith(route));
  const isAuthRoute = AUTH_ROUTES.some((route) => pathname.startsWith(route));

  // Unauthenticated user trying to access a private route → redirect to login
  if (isPrivate && !authenticated) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", pathname); // preserve intended destination
    return NextResponse.redirect(loginUrl);
  }

  // Authenticated user trying to access login/register → redirect to home
  if (isAuthRoute && authenticated) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  /*
   * Match all paths except:
   * - _next/static  (Next.js static assets)
   * - _next/image   (Next.js image optimization)
   * - favicon.ico
   * - public files  (png, svg, jpg, etc.)
   */
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
