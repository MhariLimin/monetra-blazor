# Codex Session Guide

Read this file first for project-shaped work in BillFlow.

## Load Order

1. Always read:
   - `.codex/context/product.md`
   - `.codex/context/current-state.md`
   - `.codex/context/architecture.md`
   - `.codex/context/conventions.md`
2. For planning, backlog, or feature work, also read:
   - `.codex/context/roadmap.md`
   - `.codex/specs/index.md`
3. For implementation, read only the matching file under
   `.codex/specs/active/`, `.codex/specs/pending/`, or
   `.codex/specs/resolved/`.

## Short Commands

These prompts are valid after opening an agent in the intended checkout:

- `load codex context`
- `do #1`
- `execute #1`
- `ship #1`

For a numbered command, resolve the item in the roadmap, read its linked spec,
implement it, verify it, and keep unrelated changes out of scope.

## Context Policy

- Keep durable project rules in `.codex/context/`.
- Keep feature and bug notes in `.codex/specs/`.
- Move started work into `.codex/specs/active/`.
- Move shipped and verified work into `.codex/specs/resolved/`.
- Do not put environment values, access tokens, or Supabase keys in `.codex/`.

## Current Focus

The UI is a functional prototype backed mostly by static data. The next
foundation step is connecting authenticated, owner-scoped Supabase data to the
customer, subscription, invoice, activity, and dashboard workflows.
