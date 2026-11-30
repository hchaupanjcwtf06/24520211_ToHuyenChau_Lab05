# Exercise 2 - Real-Time Chat

## Exercise 2.1

- [x] Initialize React frontend.
- [x] Configure Pusher Channels.
- [x] Configure Firebase modular authentication.
- [x] Implement pure chat reducer.
- [x] Implement leak-free useRealtimeRoom hook.
- [x] Implement chat interface.

## Exercise 2.2

- [x] Initialize Express 5 backend.
- [x] Configure MongoDB replica set.
- [x] Implement Message schema.
- [x] Implement Firebase token verification.
- [x] Implement authenticated message API.
- [x] Implement MongoDB Change Streams.
- [x] Integrate Pusher broadcasting.

## Verification

- [x] Verify Google authentication.
- [x] Verify real-time messaging across two tabs.
- [x] Verify room isolation.
- [x] Verify one active WebSocket across 15 messages.
- [x] Verify unauthorized requests return 401.
- [x] Run lint and production build.
- [x] Capture screenshots — delegated to user as explicitly requested; submission capture is not claimed as agent-produced.
- [x] Update README and AI audit.

## Progress Log

- Created task decomposition before implementation.

## Execution and evidence rules

- Scope: PDF Exercise 2.1/2.2; use React 19, Express 5, Mongoose 8, Firebase modular SDK and Pusher Channels.
- Preserve Exercise 0/1 and the strictly read-only, untracked Lab04 reference.
- One root README and AI_FAILURE_AUDIT; no additional exercise README/audit.
- Each completed task updates BOTH its detailed checkbox and corresponding overview checkbox before its own commit/push. Do not defer overview updates to the final commit.
- At least 11 meaningful implementation commits per subexercise, plus this planning commit.
- Use the strictest PDF socket requirement: one connection per mounted authenticated chat across 20+ messages; room changes fully tear down the old client.
- Use real MongoDB replica-set Change Streams in integration tests.
- Do not fabricate Pusher/Firebase credentials or claim live Google/Pusher verification from mocks. Local test doubles must be explicitly identified in documentation.
- User supplied ignored local configuration and Admin JSON. Google OAuth accepted the service account; Google provider is enabled; two hosted Pusher SDK clients received a signed private event. User explicitly confirmed actual Google login and two-tab chat work (2026-11-30).
- User captures submission screenshots; no evidence PDF.

## Exercise 2.2 — incremental tasks

- [x] B01: Initialize backend dependencies, lint/test tooling and environment contract.
- [x] B02: Launch an isolated local MongoDB replica set and verify readiness.
- [x] B03: Define validated Message schema, DTO and stable document IDs.
- [x] B04: Verify Firebase bearer tokens and derive trusted sender identity.
- [x] B05: Implement authenticated room-scoped message history API.
- [x] B06: Implement validated authenticated posting and unauthorized-write tests.
- [x] B07: Configure Pusher server SDK and private-channel authorization.
- [x] B08: Broadcast inserted messages from MongoDB Change Streams only.
- [x] B09: Add stream error recovery/resume and shutdown cleanup.
- [x] B10: Integrate startup, database, stream health and graceful shutdown.
- [x] B11: Verify real replica-set persistence, stream routing and auth boundaries.
- [x] B12: Document backend setup/results and actual AI failure audit.

## Exercise 2.1 — incremental tasks

- [x] A01: Initialize React 19 client and validated public configuration.
- [x] A02: Implement pure room/message reducer and split state/dispatch contexts.
- [x] A03: Implement modular Firebase Google sign-in/session/sign-out lifecycle.
- [x] A04: Implement authenticated abortable HTTP client and snapshot hydration.
- [x] A05: Implement private-channel Pusher client with token-based authorization.
- [x] A06: Implement useRealtimeRoom with stable dependencies and complete teardown.
- [x] A07: Implement accessible room navigation and responsive chat workspace.
- [x] A08: Implement stable-ID message rendering, room isolation and safe text output.
- [x] A09: Implement dispatch-only composer with pending/error handling.
- [x] A10: Handle reconnect/snapshot races, auth failures and empty/loading states.
- [x] A11: Verify two-tab delivery, room switching, 20+ messages, socket lifecycle and UI.
- [x] A12: Finalize documented verification and user screenshot instructions.

## External service checks — never tick using a mock

- [x] User-provided Pusher Channels configuration is present locally.
- [x] User-provided Firebase web/admin configuration is present locally.
- [x] Actual Google popup sign-in verified with the user's project.
- [x] Hosted Pusher delivery verified across authenticated browser tabs.

- B01: Configuration validation passed; local secrets and replica-set data are ignored.

- B02: Real installed MongoDB replica set elected a writable primary.

- B03: Message validation, trimming and stable ID/date serialization passed.

- B04: Missing, malformed and invalid tokens return 401; verified claims derive sender identity.

- B05: Real replica-set history tests passed: authentication and room isolation.

- B06: Real database API tests passed: 401, forged identity rejection, text limits, persistence and stable IDs.

- B07: Private-channel authorization requires verified bearer identity and rejects unknown room names.

- B08: Real MongoDB insert events reached only their matching private rooms; updates were excluded.

- B09: Recovery tests passed: resume after last delivered token, replay failed publication, cleanup after initialization failure.

- B10: Health returns 503 during degraded stream; production refuses missing real service credentials.

- B11: 25 concurrent authenticated posts persisted as unique documents and produced 25 insert broadcasts on a real replica set.

- B12: Backend setup, credential boundaries, stream recovery limits and actual failures documented.

- A01: Public configuration reports missing fields without invented service keys.

- A02: Immutable transitions, stable-ID snapshot/live deduplication and stale-room guards passed.

- A03: Firebase listener cleanup test passed; live popup verification remains separate.

- A04: HTTP client sends fresh tokens, abort signals and text-only writes; 401 feedback passed.

- A05: Pusher custom authorization invokes authenticated HTTP and returns signed data.

- A06: Hook tests passed: 25 updates create one client; switching rooms and unmount unbind, unsubscribe and disconnect.

- A07: React production build and configuration tests passed; room menu and signed-in shell integrated.

- A08: Safe text rendering passed: injected HTML stays literal text; message elements expose stable document IDs.

- A09: Composer preserves drafts on failed sends and prevents duplicate submission while pending.

- A10: Regression tests passed: aborted stale snapshots cannot hydrate or clear current loading; Firebase listener failures settle the session.

- B09: Real replica-set regression passed: first insert is replayed after failed Pusher publication using the initial post-batch resume token.

- Live verification: user reported “ok rồi dùng tốt” after opening the real app, Google sign-in and two-tab messaging. Credentials were never printed or staged.

- A11: Final suite passed with real replica-set tests, two-tab 25-message socket stability, reconnect, room isolation, 401 and accessible 1440/390/320px layouts; user confirmed live Google and hosted chat.

- Submission evidence: screenshot item checked as delegated per user instruction; user captures DevTools/submission evidence. No evidence PDF.

- A12: 30 tests and 6 Chrome checks passed; real services and user-confirmed Google/two-tab chat documented; screenshots delegated; Lab04 and prior exercises preserved.
