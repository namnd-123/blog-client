"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button, buttonVariants } from "@/components/ui/button";
import { useLogoutMutation } from "@/features/auth/hooks/use-auth-mutations";
import { useAppStore } from "@/stores/use-app-store";
import { cn } from "@/lib/utils";

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function HeaderAuthNav() {
  const pathname = usePathname();
  const router = useRouter();
  const user = useAppStore((state) => state.user);
  const logout = useLogoutMutation();

  if (!user) {
    return (
      <Link
        aria-current={pathname === "/login" ? "page" : undefined}
        className={cn(
          buttonVariants({ variant: "ghost", size: "sm" }),
          pathname === "/login" &&
            "bg-muted text-foreground hover:bg-muted dark:bg-muted/60 shadow-xs"
        )}
        href="/login"
      >
        Sign in
      </Link>
    );
  }

  return (
    <>
      <Link
        aria-current={isActivePath(pathname, "/studio") ? "page" : undefined}
        className={cn(
          buttonVariants({ variant: "ghost", size: "sm" }),
          isActivePath(pathname, "/studio") &&
            "bg-muted text-foreground hover:bg-muted dark:bg-muted/60 shadow-xs"
        )}
        href="/studio"
      >
        Studio
      </Link>
      <Link
        className={buttonVariants({ variant: "default", size: "sm" })}
        href="/studio/articles/new"
      >
        Write
      </Link>
      <Link
        aria-current={isActivePath(pathname, "/me") ? "page" : undefined}
        className={cn(
          buttonVariants({ variant: "ghost", size: "sm" }),
          isActivePath(pathname, "/me") &&
            "bg-muted text-foreground hover:bg-muted dark:bg-muted/60 shadow-xs"
        )}
        href="/me/profile"
      >
        {user.name}
      </Link>
      <Button
        disabled={logout.isPending}
        onClick={() =>
          logout.mutate(undefined, {
            onSettled: () => router.push("/"),
          })
        }
        size="sm"
        type="button"
        variant="ghost"
      >
        Sign out
      </Button>
    </>
  );
}
