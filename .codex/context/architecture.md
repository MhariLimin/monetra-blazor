# Architecture

## Projects

- `src/Monetra.Domain`: entities and business enums.
- `src/Monetra.Application`: DTOs, repository/service contracts, and use-case
  services.
- `src/Monetra.Infrastructure`: EF Core, MySQL, Identity, repository, seeding,
  and migrations.
- `src/Monetra.Web`: Blazor components, authorization, composition root, and
  styling.

## Dependency Direction

`Web -> Infrastructure -> Application -> Domain`

Infrastructure also references Domain for EF mappings. Domain has no outward
dependencies.

## Data Model

- Customer has many Subscriptions and Invoices.
- Subscription belongs to a Customer and has many SubscriptionHistory records
  and Invoices.
- Invoice belongs to a Customer, optionally references a Subscription, and has
  many Payments.
- Activity records important operational changes.
- ApplicationUser and Identity role tables provide authentication and access.

## Runtime

Blazor uses interactive server rendering. Components call application services;
services use `IMonetraRepository`; Infrastructure implements the repository with
`MonetraDbContext`.
