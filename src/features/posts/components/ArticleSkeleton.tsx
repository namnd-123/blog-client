import { Skeleton } from "@/components/ui/skeleton";

export function ArticleSkeleton() {
  return (
    <div className="border-border grid gap-4 border-b py-5 sm:grid-cols-[1fr_160px]">
      <div className="space-y-3">
        <div className="flex gap-2">
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-5 w-20" />
        </div>
        <Skeleton className="h-7 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-4 w-48" />
      </div>
      <Skeleton className="hidden rounded-lg sm:block" />
    </div>
  );
}

export function ArticleSkeletonList({ count = 4 }: { count?: number }) {
  return Array.from({ length: count }, (_, index) => (
    <ArticleSkeleton key={index} />
  ));
}
