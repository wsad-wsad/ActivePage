# Tooling — bun locks (swap instructions)

If we ever move off bun, any agent only needs this table — change the listed part,
not the whole project.

| lock | current | if swapping |
|---|---|---|
| test runner | `bun test` (root `package.json` script `test`) | change the `test` script + rewrite `bun:test` imports (`describe/it/expect`) to the new runner's API |
| test file convention | `*.test.ts` co-located next to the module | tell the new runner its pattern (vitest: same `*.test.ts`; jest: `__tests__/`) |
| runtime checks | `bun -e "<script>"` | move the same logic into a script file for the new runtime |
| workspace linker | `bunfig.toml` → `linker = "hoisted"` (creates workspace symlinks) | new tool's workspace/linker config |
| lockfile + PM | `bun.lock`, `packageManager: bun@1.4.2` | regenerate lock, update `packageManager` |
| typecheck | `bunx tsc --ignoreConfig ...` (see scripts) | `npx tsc` — tsc itself is runtime-agnostic |

Repo-level tests (import direction) live in `tests/`; module tests are co-located `*.test.ts`.
