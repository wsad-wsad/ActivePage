# Architecture — layers

The three layers. One-way dependency, no cycles:

```mermaid
graph TD;
  A[Interface] --> B[Agent]
  B --> C[Engine]
  SH["packages/shared (leaf)"] -.-> A
  SH -.-> B
  SH -.-> C
```

Rules:
- Imports only go downward (Interface → Agent → Engine). `packages/shared` is a
  leaf: imported by all, imports nothing from the chain.
- Cross-layer concern → a topic file in `docs/architecture/`; one layer's detail →
  `docs/<layer>/architecture/`.

# Build order (V1)
1. Engine vercel ai sdk
2. Agent simple chat (pasthrough for now)
3. PDF upload → reading view
4. Random popup (hybrid trigger) → MCQ
5. FSRS schedule + streak
6. Short essay grading (agent)
7. Agent tools/skills
