# GDO Assisted Showcase

Developed by: Remben Talaban

[![Local checks on main](https://github.com/maxfactor2345-cyber/gdo-assisted-showcase/actions/workflows/check.yml/badge.svg?branch=main)](https://github.com/maxfactor2345-cyber/gdo-assisted-showcase/actions/workflows/check.yml)

**Can a team trust a green check after an AI agent changes the code?** GDO stands for Governed Delivery Orchestrator. I built this offline Node.js simulator to show how a coordinator matches checks to a revision, routes work to independent reviewers and stops when a finding remains open.

[Run the case](#run-the-case) · [Architecture](ARCHITECTURE.md) · [Design decisions](DECISIONS.md) · [Review guide](REVIEW.md) · [Security limitations](SECURITY.md)

## Run the case

From the repository root, use Node.js 22 or 24. No package installation, network or account is needed.

```sh
node demo.mjs
node --test review.test.mjs
node guard.mjs
```

Actual demo output from a synthetic fixture. These decisions carry no real authority.

```text
SYNTHETIC | A | AWAITING REVIEW | checks match | High | General + Security
SYNTHETIC | B with A evidence | HOLD | stale check | High | General + Security
SYNTHETIC | B retested with a blocker | HOLD | open hold | High | General + Security
SYNTHETIC | B with unclear scope | HOLD | unknown risk | High | General + Security
```

A needs two reviewers. B cannot reuse A’s check. Retesting B fixes the stale check but leaves the blocker open. The last scenario shows how unclear scope alone triggers a HOLD.

The demo, all 10 tests and the payload guard passed locally on macOS arm64 with Node.js 22.24.0 and 24.24.0. Hosted CI uses Node.js 24.

## Design trade-offs

I separated three questions that are easy to conflate in an agent workflow.

| Question | Design choice | Cost |
| --- | --- | --- |
| Which work did we test? | Bind evidence to one candidate | Changes trigger fresh checks |
| Who should examine it? | Route by impact, preserve independent review | Sensitive work needs more reviewers |
| Who can act? | Keep consequential actions outside the model | An explicit handoff remains |

## Why the verdict vocabulary matters

The simulator reports `HOLD` or `AWAITING REVIEW`, and nothing else. Neither verdict grants approval: a technical recommendation is distinct from authority to execute.

That constraint came from an Owner-reported exploratory comparison. The Owner described assessments of the same engineering proposal headed both “Ready subject to additional safeguards” and “Not ready” that recommended further procedural preparation while withholding execution authority. The underlying standalone outputs and session records were unavailable for independent verification. A reader skimming the first could infer permission that was never granted. Keeping approval outside the simulator’s result vocabulary reduces that ambiguity. See [ADR 02](DECISIONS.md).

## Evidence and status

- **Implemented here** — a synthetic educational simulator, tests and a local file check. Fixed scenarios use fictional labels. It provides no production governance. The simulator cannot approve work, verify people, enforce controls or run agents.

- **Design basis** — separate local exercises informed the delegation and evidence patterns. This repository reproduces neither the confidential engine nor those exercises.

- **Exploratory comparison** — in a comparison I ran, standalone Codex, Claude Code and GDO Assisted assessed the same supplied engineering documents. All three produced technically reasoned assessments; one standalone assessment highlighted a potential Git implementation hazard that I did not independently reproduce. The governed configuration produced a record bound to the assessment inputs and linked to the report’s exact SHA-256 digest, with matching disk readback and fresh-process recovery. The standalone decisions remained in conversation history and available provider/tool logs; their underlying session records were not independently preserved or verified.

  *Limits:* the governed run followed earlier activation and runtime-admission failures. The standalone outputs and session records were unavailable for independent verification. The Owner reports that the standalone sessions did not have equivalent confirmed evidence-write permissions and that session histories and environments differed. Governance was therefore not the only variable, and this does not show that standalone tools lack the capability. Matching records support integrity under a single-writer assumption, not authenticity, independent attestation or comparative performance. The exercise was document-only and did not bind the assessment to a directly verified subject repository revision.

- **Experimental** — the proposed Model Context Protocol (MCP) boundary is a design sketch. Native MCP execution and comparative efficiency remain **UNVERIFIED**.

- **Hosted CI** — the previously recorded [GitHub Actions run 52005118145 on `main`](https://github.com/maxfactor2345-cyber/gdo-assisted-showcase/actions/runs/52005118145) passed the payload guard, all 10 tests and the demo.

## Roadmap

Extend assessment recording to bind decisions to an independently verified subject repository revision as well as the applicable inputs. Simplify governance activation and verify essential recording utilities during actual session admission. Evaluate whether a read-only tool adapter can preserve evidence provenance across a trust boundary. Any comparative study needs a defined baseline, equivalent permissions and comparable tasks, model configurations and session conditions, with measured resource use.

## Licence

The [MIT licence](LICENSE) covers only the sample code and documentation in this repository. All rights to the proprietary GDO implementation and other excluded materials remain with their respective owners.
