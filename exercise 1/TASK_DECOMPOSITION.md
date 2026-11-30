# Exercise 1 - 60FPS Reels and Atomic Endorsements

## Objectives

- Implement vertical video reels.
- Implement IntersectionObserver playback lifecycle.
- Build Express 5 and Mongoose 8 REST API.
- Prevent race conditions using atomic $inc.

## Exercise 1.1

- [ ] Initialize React frontend.
- [ ] Prepare sample 60fps videos.
- [ ] Implement ReelCard and IntersectionObserver.
- [ ] Implement scroll-snap and CSS marquee.
- [ ] Implement accessible playback controls.

## Exercise 1.2

- [ ] Initialize Express 5 backend.
- [ ] Configure MongoDB connection.
- [ ] Implement EvidenceReel schema.
- [ ] Implement GET and PATCH endpoints.
- [ ] Seed demonstration data.

## Sprint 2

- [ ] Integrate frontend and backend.
- [ ] Verify offscreen video auto-pause.
- [ ] Test concurrent endorsement requests.
- [ ] Run lint and production build.
- [ ] Capture verification screenshots.
- [ ] Update shared README and AI audit.

## Progress Log

- Created Exercise 1 task decomposition before implementation.

## Execution contract

- Scope: PDF Exercise 1.1, Exercise 1.2 and Sprint 2 (pages 10–12, 23–24).
- Continue in the existing `exercise 1/` directory and shared GitHub repository.
- Never modify or track the read-only Lab04 reference; preserve completed Exercise 0.
- Keep one root README and AI_FAILURE_AUDIT for the repository.
- More than 10 meaningful commits per subexercise; update this plan in every implementation commit and push each completed task.
- User captures submission screenshots; no evidence PDF is required.
- Video source: user approved generated 60fps demo clips. They will not be represented as real PUBG/handcam footage in documentation.
- MongoDB executable found locally; use a separate project-local development/test database, without inventing credentials or touching existing databases.

## Exercise 1.2 — backend incremental tasks

- [x] B01: Initialize shared React 19 / Express 5 / Mongoose 8 toolchain.
- [x] B02: Validate environment configuration and document example variables.
- [x] B03: Implement EvidenceReel schema with numeric counters and timestamps.
- [x] B04: Implement GET reels collection and detail routes.
- [x] B05: Implement atomic PATCH endorsement and API error handling.
- [x] B06: Add MongoDB connection/startup/shutdown lifecycle.
- [x] B07: Add non-destructive seed command and deterministic fixture records.
- [x] B08: Add isolated local MongoDB development launcher.
- [x] B09: Test schema validation and GET routes against real MongoDB.
- [x] B10: Stress-test simultaneous endorsement requests against real MongoDB.
- [x] B11: Verify validation, missing IDs and API error responses.
- [x] B12: Document verified backend commands, contracts and failure audit.

## Exercise 1.1 — frontend incremental tasks

- [x] A01: Prepare approved 60fps video assets and verify actual frame rate.
- [x] A02: Implement pure reel reducer and separate state/dispatch providers.
- [x] A03: Add abortable API client with HTTP error handling.
- [x] A04: Add data-loading lifecycle, retry and request cancellation.
- [x] A05: Implement ReelCard media markup and semantic metadata.
- [x] A06: Implement 0.75 IntersectionObserver autoplay/pause lifecycle and cleanup.
- [x] A07: Add accessible playback, mute and motion controls.
- [x] A08: Implement 100dvh vertical scroll-snap and object-fit cover.
- [x] A09: Add native CSS telemetry marquee and reduced-motion support.
- [x] A10: Integrate live backend endorsements with pending/error states.
- [x] A11: Verify browser playback, rapid scrolling, keyboard and responsive behavior.
- [ ] A12: Finalize shared docs, task checklist and submission screenshot instructions.

## Final acceptance

- [ ] More than 10 implementation commits for each 1.1 and 1.2, all pushed.
- [ ] React 19 frontend and Express 5 / Mongoose 8 backend operate together.
- [ ] Real video files verified at 60fps; no claim of real PUBG footage for generated demos.
- [ ] Offscreen videos pause; observer and fetch cleanup verified.
- [ ] Real MongoDB stress test proves no lost endorsement updates.
- [ ] Strict lint, tests and production build pass.
- [ ] Lab04 unchanged/untracked and Exercise 0 preserved.
- [ ] Shared README/audit updated; screenshot capture delegated to user.

- B01: Required stack imports verified; strict lint and initial production build pass.

- B02: Configuration tests passed; local database uses isolated port 27018 and no credentials are invented.

- B03: Schema tests passed for required fields, local media paths, numeric defaults, min validation, timestamps and indexes.

- B04: GET contract tests passed for stable ordering, valid IDs, malformed IDs and absent records.

- B05: Atomic operator/options and overposting protection verified; no read-modify-save path exists.

- B06: Real local MongoDB lifecycle test passed: connect before listening, health readiness, idempotent shutdown and disconnect.

- B07: Seed contract tests passed: only setOnInsert upserts of approved fixtures; existing endorsements preserved.

- B08: Real launcher test passed: loopback bind, successful ping, project-only database path and cleanup.

- B09: Real MongoDB GET/schema/seed tests passed after passing a mutable copy to Mongoose, which decorates upserts with its version key.

- B10: Real MongoDB persisted all 100 simultaneous increments with unique sequential returned counts and exact final total.

- B11: Malformed IDs/JSON, oversized payloads, missing documents/routes and async failure redaction passed.

- B12: Shared API contracts, isolated database commands and real concurrency results documented; actual Mongoose seed failure audited.

- A01: FFmpeg decoded all three MP4 files at 60fps with exactly 360 frames each; generated-demo provenance recorded.

- A02: Deterministic immutable transitions, invalid IDs and non-regressing returned counters passed.

- A03: AbortSignal forwarding, invalid responses and single-attempt mutation errors verified.

- A04: Validated loading and unresolved-request cancellation passed.

- A05: Article/video semantics and inline muted media attributes passed; production build verified.

- A06: Observer threshold, offscreen pause, late play resolution race and disconnect cleanup passed.

- A07: Media mute changes, play/pause event state and native pressed controls verified.

- A08: Production build passed with 100dvh-based viewport sizing, native y-mandatory snap and cover-fit media.

- A09: Native keyframe ticker and user pause implemented; reduced-motion CSS disables animation; build passed.

- A10: Pending click deduplication and server-returned count passed UI testing; request cleanup and error feedback implemented.

- A11: Seven Chrome checks passed against real MongoDB/API, visual QA inspected, and persistent local-stack startup smoke passed. Full unit suite and build verified.
