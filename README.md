# GDO Assisted Showcase

**AI architecture portfolio · governed agent delivery · offline Node.js 24**

[Architecture](ARCHITECTURE.md) · [Design decisions](DECISIONS.md) · [Review guide](REVIEW.md) · [Security limitations](SECURITY.md)

GDO Assisted addresses a coordination problem in AI-assisted software delivery. When several agents work on a change, how can a team tell which revision each agent examined, which findings remain open and who can authorize the next step?

The [full project architecture](ARCHITECTURE.md) uses native agent delegation to separate implementation from independent review. A coordinator assigns one builder, routes the same revision to reviewers based on risk and records findings against that revision. The proposed Model Context Protocol (MCP) integration would carry tool results across a trust boundary. The host would still need to verify their source and revision before treating them as evidence.

**This public simulator** illustrates evidence matching, review routing and HOLD decisions with fictional data. It runs entirely offline without agents or an MCP connection.

## Who reviewed this revision?

A coding agent fixes a defect after review. The dashboard still shows a green check. Can a coordinator safely reuse it? Only if the evidence covers the exact revision under consideration. Even a fresh check leaves unresolved findings open.

### Run the case

From the repository root with Node.js 24, run these commands. No installation, network or account is needed.

```sh
node demo.mjs
node --test review.test.mjs
node guard.mjs
```

Read the four lines in order. A awaits two reviewers. B inherits a stale check and stops. Retesting B still leaves a blocker. The last case independently shows what happens when scope is unclear. A successful process exit means the illustration ran, including its expected HOLDs.

## Design trade-offs

I separated three questions that are easy to conflate in an agent workflow.

| Question | Design choice | Cost |
| --- | --- | --- |
| Which work did we test? | Bind evidence to one candidate | Changes trigger fresh checks |
| Who should examine it? | Route by impact, preserve independent review | Sensitive work needs more reviewers |
| Who can act? | Keep consequential actions outside the model | An explicit handoff remains |

## Evidence and status

- **Implemented here** — a synthetic educational simulator, tests and a local file check. Fixed scenarios use fictional labels. It provides no production governance. The simulator cannot approve work, verify people, enforce controls or run agents.
- **Design basis** — separate internal local exercises informed the delegation and evidence patterns. This repository reproduces neither the confidential engine nor those proofs.
- **Experimental** — the MCP boundary is a design sketch. Native MCP execution and comparative efficiency remain **UNVERIFIED**.
- **Hosted CI** — [GitHub Actions run 51991327752 on `main`](https://github.com/maxfactor2345-cyber/gdo-assisted-showcase/actions/runs/51991327752) passed the payload guard, all 10 tests and the demo.

## Roadmap

Evaluate whether a read-only tool adapter can preserve evidence provenance across a trust boundary. Any efficiency study needs a defined baseline and comparable tasks.

## Licence

The [MIT licence](LICENSE) covers only the sample code and documentation in this repository. All rights to the proprietary GDO implementation and other excluded materials remain with their respective owners.
