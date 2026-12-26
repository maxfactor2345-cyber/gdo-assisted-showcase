# From agent output to a reviewable candidate

### 1 · Native delegation design

The solid relationships summarize patterns observed in separate local exercises. Dashed lines show a proposed handoff. No delegation runs in this repository.

```mermaid
flowchart TD
  H[Human owner] -->|bounded task| C[Coordinator]
  C -->|native delegation| B[Single builder]
  B -->|candidate and checks| C
  C -->|same revision| G[Independent General]
  C -->|when required| S[Independent Security and specialists]
  G -->|findings| C
  S -->|findings| C
  C -->|checkpoint| R[Evidence recorder]
  C -.->|proposed action| H
```

The coordinator sequences writers. Reviewers inspect the whole candidate independently. A recorder preserves who observed what. Invoking a role shows dispatch. Compliance requires examining behavior. Enforcement requires technical controls such as read-only permissions.

### 2 · What the local simulator decides

```mermaid
flowchart LR
  F[Fixed example] --> R[Select reviewers]
  R --> Q{Known scope and valid ID?}
  Q -->|no| H[HOLD]
  Q -->|yes| E{Passing check for this ID?}
  E -->|no| H
  E -->|yes| O{Known empty hold list?}
  O -->|no| H
  O -->|yes| A[Awaiting review]
```

The code collects all applicable reasons in one pass. Each example is independent. A real workflow would preserve prior findings across revisions and require an explicit disposition. Processing a valid HOLD is expected behavior and says nothing about misconduct.

### 3 · Evidence and tool trust boundaries

```mermaid
flowchart LR
  subgraph Local_simulator
    F[Fictional check] --> D[Decision function] --> T[Terminal]
  end
  subgraph Proposed_host
    C[Coordinator] -.-> P[Scope and disclosure checks]
    P -.-> M[MCP client]
    V[Verify provenance and revision] -.-> L[Evidence record]
  end
  M -.->|minimal query| X[External MCP server]
  X -.->|untrusted result| V
```

Solid arrows run locally. All dotted paths are planned. Model Context Protocol (MCP) could transport a check result. A host would still need to authenticate the source, bind the result to the repository and revision, reject stale or malformed replies and restrict outbound fields. Tool text must never grant privileges. No server or wire fixture is included.
