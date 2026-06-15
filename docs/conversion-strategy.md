# React to Blazor Conversion Strategy

## Shared Shell

The React router, protected route wrappers, sidebar, layout, modal, stat card,
and status badge become Blazor routing, `AuthorizeRouteView`, Razor layouts,
shared components, and CSS. Supabase authentication becomes ASP.NET Identity.
Static arrays become EF Core queries through application services.

## Login

- Preserve the split hero/form composition and Monetra branding.
- Use a server POST endpoint backed by `SignInManager`.
- Redirect authenticated users to the dashboard.
- Provision accounts and roles through Identity seeding or administration.

## Dashboard

- Replace array-derived counters with service queries.
- Compute active subscriptions and normalized monthly recurring revenue.
- Show pending/overdue invoice counts, recent invoices, and activity records.

## Customers

- Convert search and status state to interactive Razor component state.
- Replace visual-only create/profile modals with validated service actions.
- Calculate customer MRR from active subscriptions.

## Subscriptions

- Persist subscription creation.
- Implement trial, active, suspended, and cancelled transitions.
- Store every transition with actor, time, previous state, and notes.
- Restrict cancellation to Admin.

## Invoices

- Generate persisted invoices with unique numbers.
- Filter and list invoice state.
- Record mark-paid actions as Payment rows and Activity rows.
- Show payment history.

## Settings

- Replace prototype billing/settings controls with current account and role
  information.
- Defer password recovery, profile editing, and user administration to roadmap
  items that can be implemented against Identity safely.

## Reports

- Add a new route for paid revenue by month, subscription status distribution,
  and customer growth.
