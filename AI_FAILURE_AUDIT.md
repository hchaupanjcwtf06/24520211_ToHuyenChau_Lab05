# AI failure audit · Lab05

Shared log for all exercises. Record actual failures only; do not invent implementation incidents.

## Audit format

Each entry includes the task/prompt context, broken output or command, observed failure, root cause, correction, and verification. Runtime setup failures are distinguished from application defects.

## SETUP-01 · PDF reader unavailable

- Context: read the provided Lab 5 PDF before implementation.
- Failed commands: `python -c ...` and `py -c ...`.
- Observed: Python was absent from PATH and the launcher had no installed interpreter.
- Cause: assumed a Python PDF runtime existed on this Windows computer.
- Correction: temporarily installed `pdfjs-dist` from npm, extracted all 34 pages and rendered contact sheets; removed temporary reader artifacts after inspection.
- Verification: read all exercise/homework requirements and rubric, including the differing pagination, socket and endpoint examples. This is a tooling incident, not an application-code defect.

## SETUP-02 · Git ownership boundary

- Context: initialize the shared repository and push the initial task plan.
- Failure: Git reported dubious ownership between the Windows user and sandbox user; initial remote/add/commit calls did not complete.
- Cause: `.git` was created by a different account from the elevated Git process.
- Correction: scope `safe.directory` to this exact repository for each Git invocation (`git -c safe.directory=...`); do not change global trust settings.
- Verification: initial plan committed and pushed; Lab04 is ignored.

## SETUP-03 · PowerShell and esbuild assumptions

- Context: run the first lint/test/build check.
- Failure: `npm` resolved to blocked `npm.ps1`; after using `npm.cmd`, sandboxed esbuild could not traverse an ancestor directory while loading Vite configuration.
- Cause: machine execution policy and sandbox read restrictions, not a React implementation error.
- Correction: use `npm.cmd` and the approved elevated test runner. No execution policy or endpoint protection was changed.
- Verification: initial lint, component test and production build passed in the approved environment.

## WORKFLOW-01 · Mixed Windows line endings in task updates

- Context: commit A02 after initial-state tests passed.
- Failure: `git diff --cached --check` flagged CRLF lines as trailing whitespace when the temporary helper disabled automatic conversion.
- Cause: the existing task plan retained mixed CRLF/LF line endings.
- Correction: normalize the task plan to LF before staging and make the helper safe to retry an uncommitted task update.
- Verification: whitespace check passed and A02 was committed/pushed once; no empty or duplicated implementation commit was created.

## Exercise 0.1 application audit

No broken React reducer/context snippet has been observed so far. The pure reducer, split contexts, theme cleanup, guarded hooks and Profiler isolation tests passed. This statement records observed results; it does not invent a hallucination for the audit rubric.
