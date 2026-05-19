import { BlogListPage } from "@/features/posts/components/BlogListPage";

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <BlogListPage
      category={slug}
      title={`Topic: ${slug}`}
      description="Articles filtered by this topic."
    />
  );
}
