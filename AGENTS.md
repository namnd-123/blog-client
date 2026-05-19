<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:hook-rules -->

## React Hooks — Rules

### General

- Only call hooks at the **top level** of a component or custom hook — never inside loops, conditions, or nested functions.
- Only call hooks inside **`"use client"`** components or custom hooks. Never in Server Components.
- Prefix all custom hooks with `use` (e.g. `useAuth`, `useLocalStorage`).
- Extract repeated hook logic into a **custom hook** under `src/hooks/` (shared) or `src/features/<name>/hooks/` (feature-scoped).

### useState / useReducer

- Use `useState` for simple, independent values.
- Use `useReducer` when state has multiple sub-values that change together, or next state depends on previous.
- Initialize expensive state with a **lazy initializer** — `useState(() => compute())`, not `useState(compute())`.
- Always add an SSR guard before accessing `window` / `document` inside a state initializer:
  ```ts
  useState(() => {
    if (typeof window === "undefined") return defaultValue;
    return window.localStorage.getItem(key);
  });
  ```

### useEffect

- Every value used inside `useEffect` must appear in the dependency array.
- Prefer derived state or event handlers over `useEffect` for data transformations.
- Always return a cleanup function if the effect sets up a subscription, timer, or listener.
- Never fetch data inside `useEffect` — use React Query (`useQuery`) instead.

### useRef

- Use `useRef` for values that must persist across renders **without causing a re-render** (e.g. timers, DOM nodes).
- Do **not** use `useRef` as a workaround to skip adding values to `useEffect` dependencies.

### useMemo / useCallback

- Do **not** wrap every value/function — only memoize when:
  - The computation is provably expensive (measured with profiler).
  - A stable reference is required (passed to `memo()` child or used in a dependency array).
- Prefer `useDeferredValue` over manual memoization for search/filter inputs.

### Custom hooks

- A custom hook must return a **stable, minimal API** — prefer named actions over raw state setters.
- Feature-scoped hooks live in `src/features/<name>/hooks/use-<name>.ts`.
- Shared hooks live in `src/hooks/use-<name>.ts`.

---

## React Hook Form — Rules

### Setup

- Always pair `useForm` with a **Zod schema** via `zodResolver`. Never validate manually inside `onSubmit`.
  ```ts
  const form = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });
  ```
- Keep the Zod schema in a dedicated file: `src/features/<name>/schemas/<name>-schema.ts`.
- Export both the schema and its inferred type from the schema file:
  ```ts
  export const loginSchema = z.object({ ... });
  export type LoginSchema = z.infer<typeof loginSchema>;
  ```

### Submission

- Handle async submission via `useMutation` (React Query) — not an `async onSubmit` directly.
  ```ts
  const mutation = useMutation({ mutationFn: loginUser });
  <form onSubmit={handleSubmit((data) => mutation.mutate(data))} />
  ```
- Use `mutation.isPending` (not `formState.isSubmitting`) to disable the submit button.

### Field registration

- Prefer `register()` for native inputs. Use `Controller` only for custom/headless UI components that don't forward a ref.
- Always bind `aria-invalid` and `data-invalid` for accessible error styling:
  ```tsx
  <Input aria-invalid={Boolean(errors.email)} {...register("email")} />
  ```

### Error display

- Use the shared `<FieldError errors={[errors.fieldName]} />` component — never render `errors.field?.message` inline.
- Wrap every field with `<Field>`, `<FieldLabel>`, and `<FieldError>` for consistent layout and accessibility.

### Schema rules (Zod v4)

- Use `z.email()` for email fields — not `z.string().email()`.
- Use `z.string().min(N, "message")` for length constraints.
- Define reusable refinements (e.g. password strength) in the schema file, not in the component.
<!-- END:hook-rules -->

<!-- BEGIN:blog-client-rules -->

## Blog Client Rules

This repo is the public/client blog app. Admin workflows belong to the separate `blog-admin` repo and must not be added here unless explicitly requested.

Before implementing blog-client features, follow these local rule files:

- `docs/rules/design-system.md` for visual direction, dark mode, layout, typography, accessibility, and responsive rules.
- `docs/rules/code-rules.md` for structure, API usage, React Query, hooks, React Hook Form, TypeScript, and performance checklists.
- `docs/roadmap.md` for the phased implementation plan.

Route naming rules:

- Public reader routes use `/blog`, `/topics`, `/tags`, `/series`, and `/search`.
- Author self-service routes, when added, use `/studio` and `/studio/articles`.
- Avoid `/posts` for public UI routes; `posts` remains only an API/backend domain term.

<!-- END:blog-client-rules -->
