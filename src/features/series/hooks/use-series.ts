"use client";

import { useQuery } from "@tanstack/react-query";
import {
  getSeriesBySlug,
  listSeries,
  seriesQueryKeys,
} from "@/features/series/api/series";

export function useSeriesList() {
  return useQuery({
    queryKey: seriesQueryKeys.lists(),
    queryFn: ({ signal }) => listSeries({ signal }),
  });
}

export function useSeries(slug: string) {
  return useQuery({
    queryKey: seriesQueryKeys.detail(slug),
    queryFn: ({ signal }) => getSeriesBySlug(slug, { signal }),
    enabled: Boolean(slug),
  });
}
