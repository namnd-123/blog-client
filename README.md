# Next.js Boilerplate

Reusable Next.js base project for starting product work with App Router, strict TypeScript, shared UI primitives, React Query, Zustand, React Hook Form, Zod, Vitest, ESLint, Prettier, Husky, lint-staged, and Commitlint.

> For AI agents: follow `AGENTS.md` before editing code. This project uses a newer Next.js version, so read the relevant guide in `node_modules/next/dist/docs/` before changing Next.js APIs or file conventions.

## Tech Stack

| Layer           | Tool                                             |
| --------------- | ------------------------------------------------ |
| Framework       | Next.js 16 App Router                            |
| Language        | TypeScript 5 strict mode                         |
| Styling         | Tailwind CSS v4                                  |
| UI primitives   | Base UI + shadcn                                 |
| Client state    | Zustand 5                                        |
| Server state    | TanStack React Query v5                          |
| Forms           | React Hook Form + Zod v4                         |
| Icons           | Lucide React                                     |
| Tests           | Vitest + Testing Library                         |
| Quality         | ESLint, Prettier, Husky, lint-staged, Commitlint |
| Package manager | pnpm                                             |

## Current Structure

```txt
src/
├── app/
│   ├── api/
│   │   ├── health/route.ts
│   │   └── items/
│   │       ├── route.ts
│   │       └── [id]/route.ts
│   ├── login/page.tsx
│   ├── error.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── loading.tsx
│   ├── not-found.tsx
│   └── page.tsx
├── components/
│   ├── shared/
│   │   ├── AppShell.tsx
│   │   ├── PageSpinner.tsx
│   │   ├── Providers.tsx
│   │   └── ThemeToggle.tsx
│   └── ui/
│       ├── badge.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── field.tsx
│       ├── input.tsx
│       ├── label.tsx
│       ├── separator.tsx
│       ├── skeleton.tsx
│       └── spinner.tsx
├── config/
│   └── env.ts
├── features/
│   ├── auth/
│   │   ├── components/
│   │   │   ├── LoginForm.tsx
│   │   │   └── LoginPage.tsx
│   │   └── schemas/
│   │       ├── login-schema.test.ts
│   │       └── login-schema.ts
│   ├── example/
│   │   ├── api/items.ts
│   │   ├── components/ItemsPage.tsx
│   │   ├── hooks/use-items.ts
│   │   └── server/items-store.ts
│   └── home/
│       └── components/HomePage.tsx
├── hooks/
│   ├── use-local-storage.test.ts
│   └── use-local-storage.ts
├── lib/
│   ├── api-client.test.ts
│   ├── api-client.ts
│   ├── react-query.ts
│   ├── storage.test.ts
│   ├── storage.ts
│   ├── utils.test.ts
│   └── utils.ts
├── stores/
│   └── use-app-store.ts
├── test/
│   └── setup.ts
└── types/
    └── common.ts
```

## Architecture Rules

### App Router is routing only

Files under `src/app/**/page.tsx` should stay thin. They import and render feature-level page components.

```tsx
import { LoginPage } from "@/features/auth/components/LoginPage";

export default function Page() {
  return <LoginPage />;
}
```

Route handlers under `src/app/api/**/route.ts` should stay thin and delegate business logic to feature/server modules when logic grows.

### Feature-first modules

Feature code lives under `src/features/<feature-name>/`.

Common folders:

| Folder        | Purpose                                          |
| ------------- | ------------------------------------------------ |
| `components/` | Feature UI and page-level components             |
| `api/`        | Fetchers, query keys, request/response types     |
| `hooks/`      | Feature-scoped custom hooks                      |
| `schemas/`    | Zod schemas and inferred types                   |
| `server/`     | Server-only feature logic used by route handlers |
| `lib/`        | Pure feature helpers                             |

Features should not import from other features. Move shared code to `src/components`, `src/lib`, `src/hooks`, or `src/types`.

### Shared layers

- `src/components/ui`: design-system primitives only.
- `src/components/shared`: app-level shell, providers, loading UI, theme controls.
- `src/lib`: cross-feature utilities and singleton factories.
- `src/hooks`: reusable hooks shared by multiple features.
- `src/stores`: global client state.
- `src/config`: typed environment access.
- `src/types`: shared TypeScript types.

## Data Flow

```txt
src/app/**/page.tsx
  -> src/features/*/components/*Page.tsx
    -> React Query hooks / mutations
    -> feature API fetchers
    -> src/lib/api-client.ts
```

Forms use React Hook Form with Zod schemas:

```txt
Feature component
  -> useForm({ resolver: zodResolver(schema) })
  -> schema in src/features/<name>/schemas
  -> async submit through useMutation
```

## Environment

Copy `.env.example` when creating an app-specific `.env.local`.

```env
NEXT_PUBLIC_APP_URL=http://localhost:3002
NEXT_PUBLIC_API_URL=http://localhost:3000/api/v1
```

Access environment values through `src/config/env.ts`.

## Docker

Development container:

```bash
docker compose -f docker-compose.dev.yml up --build
```

Default host URLs:

- Client web: `http://localhost:3002`
- API expected by browser: `http://localhost:3000/api/v1`

Override port or API URL when needed:

```bash
CLIENT_WEB_PORT=3102 NEXT_PUBLIC_API_URL=http://localhost:3000/api/v1 docker compose -f docker-compose.dev.yml up --build
```

Production container:

```bash
docker compose -f docker-compose.prod.yml up --build -d
```

The production image uses Next.js standalone output. `NEXT_PUBLIC_*` values are compiled into browser bundles, so rebuild the image after changing them.

## Scripts

```bash
pnpm dev            # Start Next.js dev server
pnpm build          # Production build
pnpm start          # Start production server
pnpm lint           # ESLint
pnpm type-check     # TypeScript check
pnpm format         # Format source files
pnpm format:check   # Check formatting
pnpm validate       # format:check + lint + type-check
pnpm test           # Vitest watch mode
pnpm test:coverage  # Vitest coverage run
```

## API Routes Included

- `GET /api/health`: health check.
- `GET /api/items`: example item list.
- `POST /api/items`: example item creation.
- `GET /api/items/:id`: example item detail.
- `DELETE /api/items/:id`: example item deletion.

The item routes use an in-memory store for local demonstration only. Replace them with real persistence when starting a production project.

## Adding A Feature

1. Create `src/features/<feature-name>/`.
2. Add only the folders the feature needs: `components`, `api`, `hooks`, `schemas`, `server`, `lib`.
3. Create `src/app/<route>/page.tsx` as a thin wrapper around the feature page component.
4. Put API request code and query keys in the feature `api` folder.
5. Put forms behind Zod schemas and submit through `useMutation`.
6. Add tests for schemas, pure functions, and critical hooks/components.

## Commit Convention

Conventional Commits are enforced through Commitlint and Husky.

```txt
feat: add a new feature
fix: fix a bug
chore: internal maintenance
docs: documentation only
refactor: code change without feature or bug fix
test: add or update tests
style: formatting only
```
