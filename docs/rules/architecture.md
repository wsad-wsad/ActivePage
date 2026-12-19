# Architecture rules

Rules for writing and maintaining architectural docs `architecture/`

## Placement

- A topic inside one layer lives in `architecture/<layer>/<topic>.md`.
- A topic across multiple layers lives in `architecture/<topic>.md`.
- When a topic passes 300 lines, replace `<topic>.md` with a `<topic>/` folder at the same path.
- A `README.md` in a layer or topic folder has three parts: a short overview of what the layer or topic is for, where to start reading, and a list of its direct children linked. If a child is a folder, link the folder, not its pages.
- `architecture/README.md` is the entry for architecture docs. It holds the layer diagram and import direction, and links layer folders and cross-layer topics as they exist. Do not keep a separate layers file.
- One topic lives in one file. A cross-layer rule or mechanism has one home in `architecture/<topic>.md`; layer pages link to it instead of repeating it.
- Do not fragment a topic into many files for order. Split only when a topic passes 300 lines.

## Content

- Runtime sequence use a mermaid `sequenceDiagram`, followed by a short rules block.
- Prefer diagrams and pseudo code to prose.
- Use exact code for interfaces, schemas, and types.
- Explain how the code is used and what its public contracts are. Do not walk through internals line by line.
- Name the failure modes and possible states at each interface, not only the path where everything works.

## Freshness

- Reference content mirrors code that exists. If it is not in the code, it does not belong in reference.
- Reference pages go stale first. Re-check them against code whenever you touch the related package.
- Link to the contract in code when you can. If you copy it into docs, keep it matching exactly.
- Update the docs in the same commit as the code, when the change touches architecture.
- Delete stale pages or sections. Do not mark them outdated.

## Style

- Mark planned items as planned. Never describe them as existing.
- Link to another page instead of repeating it.

## for ai

### Writing process

- use humanlayer/show-me and miqdadgithub/antislop skill for writing docs
- Keep files small and focused. Prefer a few complete pages over many fragments.
- Write architecture slowly, one step at a time for each topic. Give each topic enough effort to be detailed and correct.
- ask the user questions until the architecture is clear and you are confident about the architecture deisgn. Do not draft a full file from an unclear brief.
- Treat user attention as a limited resource: remove repetition and low-value detail, keep every important fact.
