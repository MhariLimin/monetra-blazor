# Repository Conventions

## Commands

- `npm install`: install dependencies.
- `npm run dev`: start Vite.
- `npm run typecheck`: run TypeScript checks.
- `npm run lint`: run ESLint.
- `npm run build`: create a production build.
- `npm run preview`: preview the production build.

## Environment

The frontend expects `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
Never commit actual environment values or expose privileged Supabase keys.

## Frontend Rules

- Preserve route protection through `AuthProvider`, `ProtectedRoute`, and
  `PublicRoute`.
- Reuse shared layout, modal, stat-card, and status-badge components.
- Keep status strings aligned with database check constraints.
- Prefer typed repository/service functions for Supabase access.
- Add explicit loading, empty, and error states for remote data.

## Database Rules

- Apply schema changes through timestamped files in `supabase/migrations/`.
- Keep RLS enabled and owner-scoped for user data.
- For child rows, verify the referenced customer or subscription belongs to
  the same authenticated user.
- Never store secrets or payment card data directly in browser-managed tables.

## Verification

Run typecheck, lint, and build for shared or release-facing changes. Add focused
tests when a test harness is introduced.
