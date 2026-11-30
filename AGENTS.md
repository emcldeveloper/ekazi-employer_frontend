# Repository guide

## Stack

React + Vite, Tailwind CSS, TypeScript, Shadcn UI Components.

## UI components, styling, and themes

- Use shadcn/ui for all UI controls and patterns. Reuse installed components
  from `src/components/ui/`. If one is missing, use the official shadcn/ui
  implementation that matches the project's `base-vega` configuration.
- Use built-in props such as `variant` and `size`. Do not pass `className`
  or `style` to shadcn/ui components or their parts, including `CardContent`
  and `DialogContent`. Do not use CSS selectors, wrapper selectors, or edits
  to component source, theme tokens, or global CSS to override their styling.
- Use semantic HTML for page structure. Tailwind utilities on plain HTML
  may handle layout and spacing. Let colors inherit by default. When an
  explicit color is needed, use existing semantic theme utilities such as
  `bg-background`, `text-foreground`, `text-muted-foreground`, and
  `border-border`.
- Avoid fixed colors for theme-dependent backgrounds, text, and borders.
  Use the existing theme tokens wherever they already cover both modes.
- Check changed UI in light and dark mode, including any affected dialogs,
  menus, and form states. Report which checks you ran.

## Project and structure

eKazi employer/recruiter and admin frontend: React 19, TypeScript, Vite 8, React Router, TanStack Query, and Tailwind CSS 4. The README is the stock Vite template; use the actual configuration and source as the project reference.

- `src/main.tsx` mounts the app; `src/App.tsx` owns routes and global Query, theme, tooltip, and toast providers.
- `src/pages/landing`, `auth`, `app`, and `admin` contain public, authentication, employer, and administration screens. Feature folders colocate `components`, `forms`, and `actions` where needed.
- `src/layout` contains employer/admin shells and sidebars; `src/routes/ProtectedRoutes.tsx` handles authentication and verification redirects.
- `src/services` contains API functions; `src/hooks/<domain>` wraps them with queries/mutations, often exported through `index.ts` barrels.
- `src/@types` holds domain types; `src/schema` holds Zod validation. `src/lib`, `src/utils`, `src/constants`, and `src/config` contain shared clients, helpers, constants, and environment configuration.
- `src/components/ui` contains shadcn/Radix primitives; other shared components live in `src/components`. `src/index.css` defines Tailwind imports and theme tokens. Static files live in `public`; imported assets live in `src/assets`.

## Coding conventions and reusable patterns

- Use functional React components and hooks. Follow nearby formatting: application code generally uses two spaces, double quotes, semicolons, and trailing commas; some generated/config files differ. No formatter is configured.
- Use PascalCase for feature component files, `useX.ts` for hooks, and `<domain>.service.ts` for services. Shared UI files commonly use kebab-case. Prefer `@/` imports (mapped to `src` by Vite and TypeScript) and explicit `import type` for types.
- Keep API calls in services using `@/lib/axios`, which supplies `VITE_API_URL` and the local-storage Bearer token. Match the endpoint's response shape: services return either `res.data` or `res.data.data`.
- Reuse the service → query hook → page/form pattern in `tasks.service.ts`, `hooks/tasks/useTasks.ts`, `useCreateTask.ts`, and `pages/app/tasks/components/TaskForm.tsx`. Include pagination/search inputs in query keys and invalidate the relevant domain keys after mutations.
- Use React Hook Form with shared `Field`, `Input`, `Select`, and other UI primitives. Use `Controller` for controlled inputs; follow `schema/auth.schema.ts` and `pages/auth/Onboarding.tsx` when Zod validation is needed. Reuse Sonner toasts and `getErrorMessage` from `utils/axios-helpers.ts` for feedback; the helper returns a string.
- Reuse `cn` from `@/lib/utils`, existing component variants, and semantic Tailwind theme tokens. Extend existing UI primitives before introducing alternatives.
- Register routes in `App.tsx` under the appropriate layout/protection branch. Reuse `useRolePermissions` and existing permission constants for staff UI checks.
- TypeScript checks unused locals/parameters and switch fallthrough; ESLint includes TypeScript, React Hooks, and React Refresh rules.

## Commands and validation

Run from the repository root with npm (`package-lock.json` is committed). These commands match `package.json` and the output of `npm run`:

| Command           | Purpose                                                                                |
| ----------------- | -------------------------------------------------------------------------------------- |
| `npm run dev`     | Start Vite on port **3000**; `strictPort: true` makes it fail if the port is occupied. |
| `npm run build`   | Run `tsc -b`, then `vite build`; production output goes to `dist`.                     |
| `npm run lint`    | Run `eslint .`; `dist` is ignored.                                                     |
| `npm run preview` | Serve the production build locally; run the build first.                               |

In PowerShell, use `npm.cmd` if script execution policy blocks `npm.ps1`.

There is no test script, test runner configuration, or automated test suite in this repository. `src/lib/test.ts` is an Axios client using `VITE_API_TEST_URL`, not a test. For code changes, run lint and build, report existing failures separately, and manually exercise affected screens with the backend available. Do not claim automated tests passed.

Local environment configuration uses `VITE_API_URL`, `VITE_API_TEST_URL`, `VITE_BASE_URL`, and `VITE_FRONTEND_URL`; see the clients in `src/lib` and `src/config/config.ts`. `.env` is ignored; preserve local values. Keep changes scoped and preserve existing work in a dirty checkout.
