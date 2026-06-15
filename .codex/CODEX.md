# Codex Session Guide

Read this file first for project-shaped work in Monetra.

## Load Order

1. Always read:
   - `.codex/context/product.md`
   - `.codex/context/current-state.md`
   - `.codex/context/architecture.md`
   - `.codex/context/conventions.md`
2. For planning, backlog, or feature work, also read:
   - `.codex/context/roadmap.md`
   - `.codex/specs/index.md`
3. For implementation, read only the matching spec under
   `.codex/specs/active/`, `.codex/specs/pending/`, or
   `.codex/specs/resolved/`.

## Short Commands

- `load codex context`
- `load roadmap/spec files`
- `do #<roadmap item>`

For numbered work, resolve the roadmap item, read its linked spec, implement it,
verify it, and keep unrelated changes out of scope.

## Current Focus

Monetra is a native ASP.NET Core 8 Blazor Server billing operations portal.
The initial customer, subscription, invoice, dashboard, reporting, Identity,
EF Core, and MySQL foundation is implemented. The next priorities are automated
tests, production hardening, and richer exports.
