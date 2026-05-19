import { ContentState } from "@/features/posts/components/ContentState";

export function BookmarksPage() {
  return (
    <>
      <section className="mx-auto max-w-3xl py-10">
        <h1 className="text-4xl font-semibold">Bookmarks</h1>
        <div className="mt-6">
          <ContentState
            title="Bookmark list is not exposed yet"
            description="The backend supports creating bookmarks. A read endpoint can be added before rendering this list."
          />
        </div>
      </section>
    </>
  );
}
