# Flow: startup (config)

```mermaid
sequenceDiagram
    participant App as Interface (bootstrap)
    participant Cfg as shared/config
    participant Bk as backup (per-app storage)

    App->>Cfg: raw config (fetch/disk — source depends on app type)
    Cfg->>Cfg: JSON.parse → zod validate → merge defaults
    alt primary valid
        Cfg->>Bk: refresh backup (atomic, only on success)
        Cfg-->>App: setConfig(frozen) → boot
    else primary invalid, backup valid
        Cfg-->>App: boot from backup + banner "config has an error"
        Note over App: issues copyable, app keeps working
    else both invalid
        Cfg-->>App: blocking screen (issues from both + fix hint + copy)
    end
```

Rules:
- Fail fast, no half-boot: config is external data, validated before anything runs.
- Backup is written **only when primary validates** — a broken save can never
  poison the backup; fixed primary wins next load and refreshes it.
- Keys live in a **separate secure place**, per app type (see ToDo — research pending);
  `load()` receives raw values as arguments, shared owns policy, apps own I/O.
