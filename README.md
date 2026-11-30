# eKazi Employer

The frontend for eKazi employers, recruiters, and administrators. It contains:

- **Public site**: landing, about, pricing, contact, and request-a-demo pages.
- **Authentication**: registration, email verification, login, password reset, and onboarding.
- **Employer app** (`/app/*`): dashboard, company profile, jobs and applications pipeline, job seekers, applicants, clients, tasks, staff, forms, subscriptions, correspondences, notifications, and settings.
- **Admin console** (`/admin/*`): employers, recruiters, job seekers, freelancers, applicants, jobs, articles, subscriptions, reports, and reference-data settings such as countries, industries, skills, salary ranges, and permissions.

All data comes from the eKazi backend API. This repository does not include the API.

## Tech stack

- React 19 + TypeScript, built with Vite 8
- React Router 7 for routing
- TanStack Query for server state; Axios for HTTP
- React Hook Form + Zod for forms and validation
- Tailwind CSS 4 with shadcn/ui components (`components.json`) and `next-themes` for light/dark mode
- Recharts (charts), Tiptap (rich text), jsPDF (PDF export), Sonner (toasts)

## Getting started

### Prerequisites

- Node.js (a version supported by Vite 8, i.e. 20.19+ or 22.12+)
- npm. `package-lock.json` is committed, so use npm rather than another package manager.
- A running eKazi backend API

### Setup

```bash
npm install
```

Create a `.env` file in the project root. It is git-ignored.

```env
# Base URL of the eKazi API; every request in src/lib/axios.ts goes here
VITE_API_URL=http://localhost:8000/api

# Base URL for files served by the backend, such as company logos and uploads
VITE_BASE_URL=http://localhost:8000

# URL of this frontend; used for redirects when a user is logged out or unverified
VITE_FRONTEND_URL=http://localhost:3000

# Optional: alternate API used by the client in src/lib/test.ts
VITE_API_TEST_URL=
```

The values above are examples. Point them at your own backend.

### Run

```bash
npm run dev
```

The dev server runs at <http://localhost:3000>. The port is fixed (`strictPort`), so the server exits instead of picking another port if 3000 is already taken.

## Scripts

| Command           | What it does                                       |
| ----------------- | -------------------------------------------------- |
| `npm run dev`     | Start the Vite dev server on port 3000             |
| `npm run build`   | Type-check (`tsc -b`), then build to `dist/`       |
| `npm run lint`    | Run ESLint across the project                      |
| `npm run preview` | Serve the production build locally (build first)   |

On Windows PowerShell, use `npm.cmd run <script>` if the execution policy blocks `npm.ps1`.

There is no automated test suite. Before you open a change, run `npm run lint` and `npm run build`, then check the affected screens against a running backend in both light and dark mode.

## Project structure

```
src/
├── main.tsx              # Entry point
├── App.tsx               # Routes and global providers (Query, theme, tooltips, toasts)
├── @types/               # Domain types
├── assets/               # Imported images and other assets
├── components/
│   └── ui/               # shadcn/ui primitives
├── config/               # Environment-derived config (BASE_URL, FRONTEND_URL)
├── constants/            # Shared constants
├── hooks/<domain>/       # TanStack Query hooks that wrap services
├── layout/               # Employer and admin shells and sidebars
├── lib/                  # Axios client, role permissions, cn() helper
├── pages/
│   ├── landing/          # Public marketing pages
│   ├── auth/             # Login, register, verification, onboarding
│   ├── app/              # Employer/recruiter screens
│   └── admin/            # Admin screens
├── routes/               # ProtectedRoutes (auth and verification guard)
├── schema/               # Zod schemas
├── services/             # API calls (<domain>.service.ts)
└── utils/                # Helpers, e.g. getErrorMessage in axios-helpers.ts
```

## How it fits together

**Authentication.** After login, the API token is stored in `localStorage` under `token`, and `src/lib/axios.ts` sends it as a `Bearer` header on every request. `ProtectedRoutes` wraps `/app` and `/admin`. If there is no token, or if `localStorage.verified` is not `"true"`, it redirects to `VITE_FRONTEND_URL` or `/not-verified`. If the current-user request fails, it clears the token and redirects.

**Data flow.** Every feature follows the same three layers:

1. **Service** (`src/services/tasks.service.ts`): calls the API through `@/lib/axios` and returns `res.data` or `res.data.data`, depending on the endpoint.
2. **Hook** (`src/hooks/tasks/useTasks.ts`, `useCreateTask.ts`): wraps the service in `useQuery` or `useMutation`. Query keys include pagination and search parameters, and mutations invalidate the related keys.
3. **Page or form** (`src/pages/app/tasks/components/TaskForm.tsx`): uses the hook and builds forms with React Hook Form and the shared UI primitives.

The tasks feature is the reference example for this pattern.

**Permissions.** Staff-facing UI checks use `useRolePermissions` (`src/hooks/useRolePermissions.ts`) together with the constants in `src/lib/role-permissions.ts`.

## Contributing

- Add new routes in `src/App.tsx` under the correct layout and protection branch.
- Build UI from the shadcn/ui components in `src/components/ui/` and their `variant`/`size` props. Use semantic theme tokens (`bg-background`, `text-muted-foreground`, and so on) instead of fixed colors, so both themes keep working.
- Show user feedback with Sonner toasts and `getErrorMessage` from `src/utils/axios-helpers.ts`.
- Use `@/` imports (mapped to `src/`) and `import type` for types.

[AGENTS.md](AGENTS.md) has the full conventions.
