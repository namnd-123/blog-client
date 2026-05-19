"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getProfile,
  getProfileStats,
  profileQueryKeys,
  updateProfile,
} from "@/features/auth/api/auth";
import type { ProfileSchema } from "@/features/profile/schemas/profile-schema";
import { useAppStore } from "@/stores/use-app-store";

export function useProfile() {
  return useQuery({
    queryKey: profileQueryKeys.me(),
    queryFn: ({ signal }) => getProfile({ signal }),
  });
}

export function useProfileStats() {
  return useQuery({
    queryKey: profileQueryKeys.stats(),
    queryFn: ({ signal }) => getProfileStats({ signal }),
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();
  const setUser = useAppStore((state) => state.setUser);

  return useMutation({
    mutationFn: (input: ProfileSchema) =>
      updateProfile({
        displayName: input.displayName,
        bio: input.bio,
        avatarUrl: input.avatarUrl || undefined,
      }),
    onSuccess: (user) => {
      setUser(user);
      void queryClient.invalidateQueries({ queryKey: profileQueryKeys.me() });
    },
  });
}
