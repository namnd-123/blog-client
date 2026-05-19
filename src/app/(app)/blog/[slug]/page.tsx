import { PostDetailPage } from "@/features/posts/components/PostDetailPage";

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <PostDetailPage slug={slug} />;
}
