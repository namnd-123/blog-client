import { PreviewArticlePage } from "@/features/studio/components/PreviewArticlePage";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <PreviewArticlePage id={id} />;
}
