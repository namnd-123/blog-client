"use client";

import { useRouter } from "next/navigation";
import { ArticleForm } from "@/features/studio/components/ArticleForm";
import { useCreateArticle } from "@/features/studio/hooks/use-studio-articles";

export function NewArticlePage() {
  const router = useRouter();
  const create = useCreateArticle();

  return (
    <>
      <section className="mx-auto max-w-3xl py-10">
        <h1 className="text-4xl font-semibold">New article</h1>
        <div className="mt-6">
          <ArticleForm
            isPending={create.isPending}
            onSubmit={(input) =>
              create.mutate(input, {
                onSuccess: () => router.push("/studio/articles"),
              })
            }
          />
        </div>
      </section>
    </>
  );
}
