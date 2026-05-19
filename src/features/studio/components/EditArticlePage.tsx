"use client";

import { useRouter } from "next/navigation";
import { ArticleForm } from "@/features/studio/components/ArticleForm";
import {
  useMyArticle,
  useUpdateArticle,
} from "@/features/studio/hooks/use-studio-articles";

export function EditArticlePage({ id }: { id: string }) {
  const router = useRouter();
  const article = useMyArticle(id);
  const update = useUpdateArticle(id);

  return (
    <>
      <section className="mx-auto max-w-3xl py-10">
        <h1 className="text-4xl font-semibold">Edit article</h1>
        <div className="mt-6">
          <ArticleForm
            article={article.data}
            isPending={update.isPending}
            onSubmit={(input) =>
              update.mutate(input, {
                onSuccess: () => router.push("/studio/articles"),
              })
            }
          />
        </div>
      </section>
    </>
  );
}
