# Live Dashboard Metrics

## Goal

Replace static dashboard metrics, revenue series, activity, and recent invoices
with live owner-scoped data.

## Scope

- Define aggregate queries and date boundaries.
- Handle empty accounts and partial failures.
- Keep monetary calculations consistent and avoid floating-point assumptions.

## Verification

- Compare dashboard totals with underlying rows.
- Typecheck, lint, and build.
