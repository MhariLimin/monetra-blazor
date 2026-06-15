# Current State

## Implemented

- React 18, TypeScript, Vite, Tailwind, React Router, Lucide, and Recharts.
- Supabase client configuration and email/password authentication.
- Protected routes for dashboard, customers, subscriptions, invoices, and
  settings.
- Responsive dashboard and management screens with filters and detail modals.
- Supabase migration for customers, subscriptions, invoices, and activities.
- Row-level security policies scoped by `auth.uid()`.

## Prototype Boundaries

- Business screens currently read from `src/data/dummy.ts`.
- Most create, update, export, settings, and destructive controls are visual
  only.
- No automated test suite is present.
- No deployment or CI configuration is present.

## Known Gaps

- Replace dummy data with typed Supabase queries and mutations.
- Add loading, empty, error, and optimistic-update behavior.
- Validate cross-table ownership, not only each row's `user_id`.
- Add tests for authentication, data isolation, and critical billing flows.
