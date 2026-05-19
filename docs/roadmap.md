# Blog Client Implementation Roadmap

## Phase 0 - Foundation Rules

- Add design system rules.
- Add clean code, API, hooks, and form rules.
- Align environment and API client with the backend response envelope.
- Update app shell, metadata, and theme tokens from boilerplate to blog client.

## Phase 1 - Public Reader MVP

- Routes: `/`, `/blog`, `/blog/[slug]`, `/topics/[slug]`, `/tags/[slug]`, `/series/[slug]`, `/search`.
- Features: post list, post detail, topics, tags, series, search.
- Components: article card, article list row, topic rail, tag filter, markdown renderer, post skeletons.
- API integration: public posts, post by slug, categories, tags, series, search.
- SEO: metadata for home, listing, and article detail.

## Phase 2 - Interactions

- Auth-aware actions: comments, reactions, bookmark, follow, report.
- Public actions: view and share tracking.
- UI states: unauthenticated prompts, optimistic reaction/bookmark updates, comment empty/loading/error states.
- API integration: interactions endpoints and precise React Query invalidation.

## Phase 3 - Auth and Profile

- Supabase client integration.
- Token provider wiring for `api-client`.
- Preferred refresh strategy: backend-managed `httpOnly` refresh cookie, client stores only access token in memory/store.
- Fallback refresh strategy: client-managed refresh cookie with `expires` set from backend expiry. Do not store refresh tokens in `localStorage`.
- Routes: `/login`, `/register`, `/forgot-password`, `/me/profile`, `/me/settings`, `/me/bookmarks`, `/me/following`.
- Forms: login/register/profile schemas with React Hook Form and Zod.
- Session refresh and unauthorized handling.

## Phase 4 - Author Studio

- Routes: `/studio`, `/studio/articles`, `/studio/articles/new`, `/studio/articles/[id]/edit`, `/studio/articles/[id]/preview`, `/studio/media`.
- Features: create/edit/publish own articles, markdown editor, cover upload, SEO fields, categories, tags.
- API integration: `me/posts`, publish, preview token, media upload.
- Performance: dynamically load editor and markdown-heavy tooling.

## Phase 5 - Polish and Hardening

- Responsive visual QA for mobile/tablet/desktop.
- Dark mode QA for every route.
- Accessibility audit.
- Error boundary and not-found copy refinement.
- Query caching and pagination tuning.
- Test coverage for API fetchers, schemas, hooks, and critical UI behavior.
