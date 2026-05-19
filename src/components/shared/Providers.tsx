"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { useEffect, useState, type ReactNode } from "react";
import {
  configureBlogApiClient,
  refreshSession,
} from "@/lib/api-client-config";
import { createQueryClient } from "@/lib/react-query";
import { useAppStore } from "@/stores/use-app-store";

export function Providers({ children }: { children: ReactNode }) {
  configureBlogApiClient();

  const [queryClient] = useState(() => createQueryClient());

  useEffect(() => {
    if (!useAppStore.getState().accessToken) {
      void refreshSession();
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {process.env.NODE_ENV === "development" ? <ReactQueryDevtools /> : null}
    </QueryClientProvider>
  );
}
