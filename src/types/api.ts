import type { ApiMeta } from "@/lib/api-client";

export type QueryParamValue = string | number | boolean | null | undefined;

export type QueryParams = Record<string, QueryParamValue>;

export type PaginatedResult<T> = {
  data: T[];
  meta: ApiMeta;
};
