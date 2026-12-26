# Architecture decisions

These decisions cover the teaching sample only.

### ADR 01 · Match evidence by identity

**Problem** — A branch can move while a check runs.

**Decision** — Compare the candidate and check labels exactly. Reject malformed labels even when both sides agree.

**Consequence** — A revision makes old evidence unusable. Short fictional labels keep the example readable but cannot authenticate content. A live system would need immutable repository and commit references plus trusted check provenance.

### ADR 02 · Separate routing from approval

**Problem** — Naming a reviewer can look like a completed review.

**Decision** — Return required reviewers even on HOLD. End at awaiting review at most. Keep approval and execution outside the result vocabulary.

**Consequence** — The sample can explain the next step. It cannot establish reviewer independence or resolve an issue.

### ADR 03 · Keep the example offline

**Problem** — A live tool call introduces credentials, disclosure decisions and provider behavior into a small architecture exercise.

**Decision** — Use fixed in-memory examples and the Node standard library. Accept no CLI input.

**Consequence** — Reviewers can reproduce the same failure cases locally. Transport, persistence, concurrency and runtime isolation remain untested.
