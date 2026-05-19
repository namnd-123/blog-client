# Blog Client Code Rules

These rules are the development checklist for clean code and performance in `blog-client`.

## Structure

- `src/app/**/page.tsx` stays thin and renders a feature page component.
- Feature code lives under `src/features/<feature>/`.
- Shared UI primitives live under `src/components/ui`.
- App-level shell/providers live under `src/components/shared`.
- Cross-feature utilities live under `src/lib`, `src/hooks`, `src/types`, or `src/config`.
- Do not import one feature from another feature. Move shared logic up to a shared layer.
- Public blog features should be split by domain: `posts`, `topics`, `tags`, `series`, `search`, `interactions`, `auth`, `profile`, `studio`.

## TypeScript

- Keep `strict` clean. Do not use `any` unless a third-party boundary forces it.
- Export request/response types from each feature API module.
- Model backend envelopes explicitly: `{ success, data, meta, error }`.
- Prefer discriminated unions for UI state that has multiple modes.
- Avoid broad global types when a feature-local type is enough.

## API Rules

- All HTTP calls go through `src/lib/api-client.ts`.
- Feature modules expose typed fetchers under `src/features/<feature>/api`.
- Query hooks consume feature fetchers; components do not call `api.get` directly.
- Include auth via the configured API client token provider.
- Preferred auth mode: backend stores the refresh token in an `httpOnly`, `Secure`, `SameSite` cookie and returns short-lived access tokens to the client.
- Fallback auth mode: client stores refresh token in a cookie with explicit `expires` matching the backend expiry. Do not use this mode when backend-managed `httpOnly` cookies are available.
- Do not store refresh tokens in `localStorage`.
- Access tokens may be kept in memory or minimal app store state only; avoid persistent storage unless a product decision explicitly accepts the risk.
- Never manually concatenate unencoded query params. Use `URLSearchParams`.
- The backend uses `/api/v1` by default; configure this through `NEXT_PUBLIC_API_URL`.
- Backend responses are wrapped. Fetchers should receive unwrapped data from the API client.
- Use `FormData` only for uploads. Do not set `Content-Type` manually for `FormData`.
- Handle `401` through the API client unauthorized callback, not per component.
- Keep retries conservative for mutations. Do not retry write operations automatically.

## React Query Rules

- Never fetch data inside `useEffect`.
- Use `useQuery` for reads and `useMutation` for writes.
- Query keys must be stable arrays exported from the feature API module.
- Include filter params in query keys.
- Use `placeholderData` or skeletons for paginated list transitions.
- Invalidate precise query keys after mutations.
- Prefer server-rendered data for SEO-critical public pages when the implementation phase reaches those routes.

## React Hooks Rules

- Hooks are called only at the top level of client components or custom hooks.
- Custom hooks start with `use`.
- Shared hooks live in `src/hooks`; feature hooks live in `src/features/<feature>/hooks`.
- Custom hooks return a small, named API. Avoid returning raw setters unless the hook is purely generic.
- Do not use `useEffect` for data transformations that can be derived during render.
- Do not use `useRef` to dodge dependency arrays.
- Use lazy state initializers for expensive or browser-only initialization.
- Use `useDeferredValue` for search text that drives expensive rendering or network calls.
- Memoize only when a stable reference is required or work is provably expensive.

## React Hook Form Rules

- Every form uses React Hook Form plus a Zod schema via `zodResolver`.
- Schemas live under `src/features/<feature>/schemas`.
- Schema files export both schema and inferred type.
- Async submits go through `useMutation`; do not write an `async onSubmit` directly.
- Disable submit using `mutation.isPending`.
- Prefer `register()` for native fields.
- Use `Controller` only for custom controls that do not forward refs.
- Every field uses `Field`, `FieldLabel`, `FieldError`, `aria-invalid`, and `data-invalid`.
- Never render `errors.field?.message` inline.
- Zod v4 email fields use `z.email()`.

## Performance Checklist

- Avoid client components unless state, effects, or browser APIs are required.
- Keep heavy editor/markdown tooling behind dynamic imports when added.
- Avoid barrel imports for large libraries.
- Start independent async work in parallel.
- Use route-level loading and skeleton states.
- Use `next/image` for remote covers after `next.config.ts` is configured for image hosts.
- Keep localStorage state minimal and versioned.
- Do not pass large serialized objects from server components into client components.

## Review Checklist

- Does this belong to `blog-client`, not `blog-admin`?
- Are routes reader-friendly and consistent with `/blog`, `/topics`, `/series`?
- Are API calls typed and centralized?
- Are hooks compliant and minimal?
- Are forms schema-driven?
- Does light/dark mode look correct?
- Are loading, empty, error, and unauthorized states covered?
- Did `pnpm lint`, `pnpm type-check`, and relevant tests pass?
