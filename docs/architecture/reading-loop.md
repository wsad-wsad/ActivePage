# Reading loop

Status: planned end to end. No runtime code exists for this loop.

```mermaid
sequenceDiagram
    participant U as UI reading view (planned)
    participant I as Interface triggers, quiz, FSRS, streak (planned)
    participant A as Agent (later)
    participant E as Engine (later)

    U->>I: reading position and progress
    I->>I: check triggers (hybrid: time + position)
    alt quiz due
        opt question generation (later)
            I->>A: question request
            A->>E: ChatRequest
            E-->>A: StreamPart stream
            A-->>I: StreamPart stream
        end
        I-->>U: quiz (MCQ or short essay)
        U->>I: answer
        I->>I: update FSRS schedule and streak
    end
    I-->>U: updated view data or no action
```

## Rules

- UI presents the reading view, popup, quiz, and input. Interface owns triggers, quiz logic, FSRS schedule, and streak.
- Send data and actions Interface to UI; send user input UI to Interface.
- Question generation goes through Agent and Engine later. Agent stays a pass-through in V0.
- Projection and quiz rendering: [ui/README.md](ui/README.md). Logic details: [interface/README.md](interface/README.md). Agent: [agent/README.md](agent/README.md).

## Open decisions

- Popup trigger rules (time and position numbers).
- FSRS: library or own implementation.
- PDF rendering and text extraction.

Tracked in [docs/flow/todo.md](../flow/todo.md).
