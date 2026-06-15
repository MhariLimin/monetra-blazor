# Current State

## Implemented

- ASP.NET Core 8 Blazor Web App with interactive server rendering.
- Clean Architecture solution split into Domain, Application, Infrastructure,
  and Web projects.
- ASP.NET Identity cookie authentication with Admin and Support Staff roles.
- EF Core code-first MySQL persistence and an initial migration.
- Repository and service layers with DTO-based UI boundaries.
- Customer create, edit, search, status, and profile workflows.
- Subscription creation, lifecycle actions, and status history.
- Invoice generation, listing, mark-paid action, and payment history.
- Dashboard metrics, recent invoices, and activity feed.
- Revenue, subscription-status, and customer-growth reports.
- Optional database/role/sample-data seeding.

## Known Gaps

- Automated unit, integration, and browser tests are not yet present.
- Invoice PDF/export and notification delivery are not implemented.
- User administration and password recovery screens are not implemented.
- Production secrets and connection strings need an external provider.
