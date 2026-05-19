import { ContentState } from "@/features/posts/components/ContentState";

export function FollowingPage() {
  return (
    <>
      <section className="mx-auto max-w-3xl py-10">
        <h1 className="text-4xl font-semibold">Following</h1>
        <div className="mt-6">
          <ContentState
            title="Following list is not exposed yet"
            description="The backend supports follow/unfollow. A read endpoint can be added before rendering this list."
          />
        </div>
      </section>
    </>
  );
}
