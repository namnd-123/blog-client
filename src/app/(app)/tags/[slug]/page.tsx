import { BlogListPage } from "@/features/posts/components/BlogListPage";

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <BlogListPage
      tag={slug}
      title={`Tag: #${slug}`}
      description="Articles filtered by this tag."
    />
  );
}
