# Exercise 3 - Agentic WebMCP

## Exercise 3.1

- [x] Reuse Exercise 2 realtime architecture.
- [x] Prepare evidence demonstration dataset.
- [x] Implement searchEvidenceClips tool.
- [x] Register WebMCP read-only tool.
- [x] Implement browser feature detection.
- [x] Implement lifecycle cleanup.

## Exercise 3.2

- [x] Implement sendSupportMessage tool.
- [x] Validate tool input.
- [x] Enforce human-in-the-loop approval.
- [x] Prevent unauthorized mutations.
- [x] Implement llms.txt.
- [x] Integrate Tailwind CSS and Lucide icons.

## Sprint 3

- [x] Integrate Firebase and realtime chat.
- [x] Verify Change Stream recovery.
- [x] Verify read-only tool execution.
- [x] Verify rejected agent action.
- [x] Verify approved agent action.
- [x] Verify one WebSocket across 10 messages.
- [x] Verify accessibility.
- [x] Run tests, lint and build.
- [x] Capture screenshots — delegated to user as requested; submission captures are not claimed as agent-produced.
- [x] Update README and AI audit.

## Progress Log

- Created task decomposition before implementation.

## Execution rules

- Scope: PDF Exercise 3.1, 3.2 and Sprint 3; preserve Exercise 0/1/2 and read-only untracked Lab04.
- Update the detailed task and relevant overview item in the same commit immediately after verification; push every completed task.
- At least 12 meaningful commits for each subexercise, plus this planning commit.
- Reuse approved synthetic evidence and existing local service configuration; never invent credentials or real telemetry claims.
- Use an isolated Exercise 3 database/ports; keep a single root README and AI_FAILURE_AUDIT.
- Browser API compatibility: PDF uses navigator.modelContext/unregisterTool; current WebMCP uses document.modelContext and registration AbortSignal. Support feature detection and lifecycle cleanup for both, document the difference.
- Every agent mutation awaits client.requestUserInteraction and an explicit human decision on the exact room/message. No model-supplied approval flag can bypass the gate.
- User captures submission screenshots; no evidence PDF. Distinguish native WebMCP verification from an injected test registry.

## Exercise 3.1 incremental tasks

- [x] A01: Reuse the verified Exercise 2 application in an isolated Exercise 3 package.
- [x] A02: Define immutable evidence fixtures with stable IDs and provenance.
- [x] A03: Implement validated, deterministic read-only evidence search.
- [x] A04: Define searchEvidenceClips JSON Schema and read-only metadata.
- [x] A05: Detect current and legacy native WebMCP capabilities without polyfilling globals.
- [x] A06: Register tools with cleanup for current AbortSignal and legacy unregisterTool.
- [x] A07: Integrate stable React registration lifecycle and session-scoped tools.
- [x] A08: Add an accessible human evidence-search interface using the same query logic.
- [x] A09: Expose live tool availability and helpful unsupported-browser state.
- [x] A10: Verify search purity, limits, hostile inputs and registration failures.
- [x] A11: Verify browser search execution, cleanup and native capability honestly.
- [x] A12: Document read-only contracts, compatibility and observed corrections.

## Exercise 3.2 incremental tasks

- [x] B01: Define strict sendSupportMessage input schema and validation.
- [x] B02: Implement cancelable human approval state with deny-by-default decisions.
- [x] B03: Build an accessible approval dialog with exact room/message preview.
- [x] B04: Implement client.requestUserInteraction consent before any mutation request.
- [x] B05: Connect approved messages to authenticated API and stable-ID reducer updates.
- [x] B06: Register mutation tool with session/room lifecycle and stale-call guards.
- [x] B07: Integrate Tailwind CSS utilities/modules and Lucide icons.
- [x] B08: Publish root-served llms.txt with schemas, rate limits and security policy.
- [x] B09: Verify denied, aborted, invalid and unauthorized actions produce no write.
- [x] B10: Verify approved action persists/broadcasts once and existing stream recovery works.
- [x] B11: Verify two-tab integration, 20+ messages, one socket, keyboard/mobile accessibility.
- [x] B12: Finalize README, shared AI audit, live-service status and screenshot checklist.

## Evidence boundaries

- [x] Real configured Firebase/Pusher connectivity verified: Google accepted Admin credentials, Google provider enabled, two hosted private SDK connections received the same event.
- [x] Actual Google login and hosted two-tab chat verified: user confirmed “dùng tốt nhé” at the Exercise 3 URL on 2026-11-30.
- [x] Native WebMCP capability checked: Chrome 158 current document API; native getTools/executeTool and logout cleanup passed with experimental web platform features enabled.
- [x] Submission screenshot capture delegated to user, with no generated evidence PDF.

- A01: Inherited real replica-set, authenticated API, reducer and lifecycle tests passed; Exercise 3 uses its own database and ports.

- A02: Twelve approved demonstration records have unique stable IDs and frozen source objects.

- A03: Player/map filtering, deterministic results, isolated copies, limits and malformed input rejection passed.

- A04: JSON schema, read-only annotations, structured input errors and cancellation passed.

- A05: Feature detection covers current document API, legacy navigator API, unsupported and insecure contexts without global polyfills.

- A06: Current registration aborts its signal; legacy teardown unregisters tools, including asynchronous completion and partial failure.

- A07: React lifecycle test passed: rerenders keep one registration and unmount aborts it.

- A08: Human evidence search uses the same pure query: player/map filtering and safe hostile text passed.

- A09: Tool availability renders native readiness and an honest unsupported-browser alternative.

- A10: Sliding-window rate limits, malformed input, cancellation, partial registration failure and read-only behavior passed.

- A11: Actual Chrome 158 native getTools/executeTool returned matching search records; logout unregistered the tool; unsupported API retained human search.

- A12: Read-only schema, budgets, provenance, current/legacy API differences and actual native test boundary documented.

- B01: Strict room/message validation rejects unknown fields, client identity and model-supplied confirmation flags.

- B02: Matching decisions, concurrency denial, cancellation, disposal, timeout and strict boolean approval passed.

- B03: Dialog previews escaped exact content/room, focuses rejection by default and ignores synthetic approval clicks.

- B04: Consent waits for explicit true; expired identity, changed rooms, cancellation and denial fail closed before any write.

- B05: Tool waits for consent before calling API, forwards cancellation and ingests the persisted stable ID; denial performs no write.

- B06: Changing rooms cancels pending approval, unregisters the old tool and rejects stale callbacks without sending.

- B07: Tailwind Vite build and approval dialog tests passed; dialogs use CSS Modules, visible focus and 44px controls with imported Lucide icons.

- B08: llms.txt schema/endpoint/budget tests passed; public directory distinguishes tool limits, bearer auth and approval rules.

- B09: Native Chrome denial, forged fields, wrong room, abort and synthetic approval produced zero POSTs; unit tests verify write quotas, fail-closed interaction and StrictMode lifecycle.

- B10: Approved tool integration persisted one verified-identity document, recovered from first-publication failure and broadcast the same stable ID; denied attempt created no document.

- A02: Catalog retains stable immutable records and now includes the existing approved Exercise 1 FPS/recoil/sync values by map; no real telemetry claim.

- Live service evidence: scripts/check-services.js passed against the user-configured Google/Pusher projects; actual Exercise 3 Google/two-tab check confirmed by user, distinct from isolated test identities.

- B11: Final unit/integration, production build and Chrome suite passed, including native WebMCP approval/denial, 25-message socket stability, mobile/keyboard accessibility and Lighthouse accessibility gate.

- Final measured evidence: 59 tests / 37 files, 16 Chrome checks and Lighthouse Accessibility 100/100. Native Chrome requires experimental features in this environment. Screenshot capture is delegated to the user.

- B12: 59 tests, 16 Chrome checks and Lighthouse Accessibility 100/100 passed; actual hosted chat confirmed by user; native feature flag and delegated screenshots documented; protected exercises unchanged.
