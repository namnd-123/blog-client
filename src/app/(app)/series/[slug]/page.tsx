import { SeriesDetailPage } from "@/features/series/components/SeriesDetailPage";

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <SeriesDetailPage slug={slug} />;
}
