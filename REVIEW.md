# Independent review guide

### Illustrative assurance model

Every governed candidate needs independent General review, including security implications. Use the highest applicable risk and honor stricter requirements.

| Band | Example | Review |
| --- | --- | --- |
| Lightweight | Authorized, isolated copy or docs with no risk, uncertainty or stricter rule | General, dedicated Security may be omitted |
| Standard | Ordinary behavior or copy without an established exception | General + Security |
| High | Policy, security, disclosure, governance, infrastructure or migration | General + Security + required specialists |

Unknown risk means HOLD and High planning until clarified. This disclosure example itself needs both reviews. The table activates no policy in any project.

In [review.mjs](review.mjs), `copy` with `eligible` stands for an already established exception. The function cannot verify eligibility. A migration adds Database review. The small vocabulary deliberately treats unfamiliar categories as unknown.

### Try to disprove the result

1. Record the exact revision or file digests before starting. Each reviewer should independently inspect the complete tree, including hidden files, before running code in an isolated checkout without credentials.
2. Run the [three local commands](README.md#run-the-case). Expect four synthetic lines, ten passing tests and a payload check success. Inspect the assertions as well as the output.
3. For General review, trace the candidate change through the fixtures. Confirm stale evidence and open issues can coexist. Check that the result never claims approval, including when the caller supplies one.
4. For Security review, examine every outbound path, workflow permission and action pin. Check for personal information and proprietary material manually. Consider what happens if a caller omits a hold or mislabels a policy change as copy. The simulator trusts those inputs.
5. Recompute identity. Record scope, observations, gaps and verdict against the unchanged revision. Preserve blocking findings through corrections. Repeat checks and independent reviews for changed bytes.

Local checks alone establish neither hosted CI results nor authority to publish.
