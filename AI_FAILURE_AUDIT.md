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
