# Load Codex Context

Use this procedure when the user says `load codex context`, `reload codex
context`, `read codex context`, or gives a numbered roadmap command.

1. Read `.codex/CODEX.md`.
2. Read:
   - `.codex/context/product.md`
   - `.codex/context/current-state.md`
   - `.codex/context/architecture.md`
   - `.codex/context/conventions.md`
3. For planning or feature work, also read:
   - `.codex/context/roadmap.md`
   - `.codex/specs/index.md`
4. For a numbered item, resolve it from the roadmap and read only its matching
   spec.
5. Before editing, inspect the current worktree and leave unrelated changes
   untouched.
6. Verify with the narrowest relevant command, expanding to `npm run
   typecheck`, `npm run lint`, and `npm run build` when appropriate.

After loading, briefly name the `.codex` files used, then continue.
