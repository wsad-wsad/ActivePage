# Flow rules

Rules for `flow/`

## main-version.md

- Records the big vision of the project. Small changes do not get a version.
- One `## V<n>` per version, labelled current or future.
- Each version has a `### Vision` section.

## todo.md

- Holds the current todo list.
- Group items by priority, highest first. The headings are:
  - `ASAP`: critical CVE, data loss, or a really big bug that blocks work.
  - `Important`: needed for the current version, or blocks other work.
  - `Normal`: planned work that can wait for a free slot.
  - `Less important`: nice to have, benchmark, or cleanup.
- Write each item as a checklist entry with a date: `- [ ] <todo> (<date>)`, for example `- [ ] fix docs (17 December 2026)`.
- The date in parentheses is the day the item was added.

## idea.md

- Holds ideas as plain checklist items with a date: `- [ ] <idea> (<date>)`. The date is the day the item was added.

## plan/

- `flow/plan/` holds plans for medium to large tasks, not quick tasks.
- Medium and large tasks are written in `todo.md` first. When execution starts, move the item into `flow/plan/` as a plan file.
- A plan states scope and intent, never mechanism. Mechanism belongs in `architecture/`.
- When a plan is built, its mechanism goes to `architecture/` and the plan file is deleted from `flow/plan/`.

## Lifecycle

- Write or edit a flow page when the direction it describes changes.
- Delete stale items and plans instead of marking them outdated.
