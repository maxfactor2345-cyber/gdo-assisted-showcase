# Security scope

Use fictional data only. The sample has no authentication, trusted history or enforcement layer. An input author can fabricate evidence. Never use these results to permit a real operation.

Run `node guard.mjs` from a clean checkout. It checks an explicit file list, rejects links, scans for a few common path and credential patterns and compares the workflow bytes with a fixed digest. Root Git metadata and local scratch directories are outside the payload. Exclude both when packaging.

The digest binds the workflow to reviewed settings only if a reviewer checks the baseline. Inspect changes to the guard and workflow together. The workflow uses pinned actions, read-only repository contents and no persisted checkout credentials. It runs candidate code. Keep secrets and privileged runners out of its reach. See [GitHub secure use](https://docs.github.com/en/actions/reference/security/secure-use).

The scan can miss encoded data, unfamiliar credentials and sensitive prose. It may flag harmless examples. It cannot detect malicious changes to itself or guarantee a stable tree during inspection. It is no substitute for an independent audit.

If you suspect disclosure, stop distribution. Use a verified private channel to reach the repository owner. Keep sensitive details out of public issues.
