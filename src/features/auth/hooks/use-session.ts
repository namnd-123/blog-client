"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { authQueryKeys, getCurrentUser } from "@/features/auth/api/auth";
import { logout } from "@/features/auth/api/auth";
import { useAppStore } from "@/stores/use-app-store";

export function useSessionQuery() {
  const accessToken = useAppStore((state) => state.accessToken);
  const setUser = useAppStore((state) => state.setUser);

  return useQuery({
    queryKey: authQueryKeys.me(accessToken),
    queryFn: async ({ signal }) => {
      const user = await getCurrentUser({ signal });
      setUser(user);
      return user;
    },
    enabled: Boolean(accessToken),
  });
}

export function useSignOut() {
  const clearSession = useAppStore((state) => state.clearSession);

  return useMutation({
    mutationFn: async () => {
      await logout();
    },
    onSettled: () => clearSession(),
  });
}
