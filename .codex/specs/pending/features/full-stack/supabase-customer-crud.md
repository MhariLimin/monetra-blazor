# Supabase Customer CRUD

## Goal

Replace customer dummy data with authenticated, owner-scoped Supabase reads and
mutations.

## Scope

- Define typed customer data access.
- Load, search, create, inspect, update, and delete customers.
- Add loading, empty, error, and success feedback.
- Confirm RLS prevents cross-user access.

## Verification

- Typecheck, lint, and build.
- Verify two authenticated users cannot read or mutate each other's customers.
