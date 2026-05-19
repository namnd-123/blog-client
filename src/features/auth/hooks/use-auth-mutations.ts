"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter, useSearchParams } from "next/navigation";
import {
  forgotPassword,
  login,
  logout,
  register,
} from "@/features/auth/api/auth";
import {
  clearRefreshTokenCookie,
  setRefreshTokenCookie,
} from "@/lib/refresh-token-cookie";
import { useAppStore } from "@/stores/use-app-store";

function getSafeNextPath(nextPath: string | null) {
  if (!nextPath?.startsWith("/") || nextPath.startsWith("//")) {
    return "/";
  }

  return nextPath;
}

export function useLoginMutation() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const setAccessToken = useAppStore((state) => state.setAccessToken);
  const setUser = useAppStore((state) => state.setUser);

  return useMutation({
    mutationFn: async (input: { email: string; password: string }) => {
      return login(input);
    },
    onSuccess: (data) => {
      setAccessToken(data.access_token);
      if (data.refresh_token) {
        setRefreshTokenCookie(data.refresh_token);
      }
      setUser(data.user);
      router.replace(getSafeNextPath(searchParams.get("next")));
    },
  });
}

export function useRegisterMutation() {
  const router = useRouter();
  const setAccessToken = useAppStore((state) => state.setAccessToken);
  const setUser = useAppStore((state) => state.setUser);

  return useMutation({
    mutationFn: async (input: {
      email: string;
      password: string;
      displayName: string;
    }) => {
      return register(input);
    },
    onSuccess: (data) => {
      if (data.access_token && data.user) {
        setAccessToken(data.access_token);
        if (data.refresh_token) {
          setRefreshTokenCookie(data.refresh_token);
        }
        setUser(data.user);
        router.push("/");
        return;
      }

      router.push("/login");
    },
  });
}

export function useForgotPasswordMutation() {
  return useMutation({
    mutationFn: async (input: { email: string }) => {
      return forgotPassword(input);
    },
  });
}

export function useLogoutMutation() {
  const clearSession = useAppStore((state) => state.clearSession);

  return useMutation({
    mutationFn: logout,
    onSettled: () => {
      clearRefreshTokenCookie();
      clearSession();
    },
  });
}
