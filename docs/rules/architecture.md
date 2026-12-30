# Architecture rules

Rules for writing and maintaining architectural docs `architecture/`

## Placement

- A topic lives in one file: `architecture/<layer>/<topic>.md` when it stays inside one layer, or `architecture/<topic>.md` when it span across layers.
- When a topic passes 300 lines, replace `<topic>.md` with a `<topic>/` folder at the same path.
- A `README.md` is the entry for `architecture/`, a layer folder, or a split topic folder. A README is the only index; do not keep a separate layers file.

## Readme content
- What the layer or topic does and where to start.
- A one-line map of direct children linked. If a child is a folder, link the folder, not its pages.

## topic content

- Prefer diagrams and pseudo code to prose.
- Use exact code for contract shapes: types, interfaces, schemas, and function signatures. Keep snippets short and link the source for the full shape.
- Explain how the code is used and what its public contracts are. Do not walk through internals line by line.
- Name the failure modes and possible states at each interface, not only the path where everything works.

## Freshness

- Reference content mirrors code that exists. If it is not in the code, it does not belong in reference.
- Reference pages go stale first. Re-check them against code whenever you touch the related package.
- Link to the contract in code when you can. If you copy it into docs, keep it matching exactly.
- Update the docs in the same commit as the code, when the change touches architecture.
- Delete stale pages or sections. Do not mark them outdated.

## Style

- Link to another page instead of repeating it.

## for ai

### Writing process

- use humanlayer/show-me and miqdadgithub/antislop skill for writing docs
- Keep files small and focused. Prefer a few complete pages over many fragments.
- Write the architecture slowly, one file at a time. After writing a file, verify links and copied code, then stop and wait for user approval before continuing.
- Before drafting a topic, the human decides which parts need a diagram, paragraph, pseudocode, or exact code. The AI may suggest options, but the human makes the final decision.
- When adding exact code, take only the contract shape from the source and check it against the source.
- ask the user questions until the architecture is clear and you are confident about the architecture deisgn. Do not draft a full file from an unclear brief.
- Treat user attention as a limited resource: remove repetition and low-value detail, keep every important fact.

### Do not
- Compressed summaries: A paragraph that reads like a bulleted list crammed into prose. If you're listing things, use a list.
- Do not paste a whole source file, function body, test, or code comments into docs.
- Do not default to code for behavior that a diagram or pseudocode can explain.
