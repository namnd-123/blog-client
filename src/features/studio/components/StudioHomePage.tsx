import { StudioArticlesPage } from "@/features/studio/components/StudioArticlesPage";

export function StudioHomePage() {
  return (
    <StudioArticlesPage
      title="Studio"
      description="Draft, preview, publish, and track your own articles."
      showMediaLink
    />
  );
}
