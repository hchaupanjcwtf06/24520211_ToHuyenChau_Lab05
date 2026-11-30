# Exercise 1 - 60FPS Reels and Atomic Endorsements

## Objectives

- Implement vertical video reels.
- Implement IntersectionObserver playback lifecycle.
- Build Express 5 and Mongoose 8 REST API.
- Prevent race conditions using atomic $inc.

## Exercise 1.1

- [x] Initialize React frontend.
- [x] Prepare sample 60fps videos.
- [x] Implement ReelCard and IntersectionObserver.
- [x] Implement scroll-snap and CSS marquee.
- [x] Implement accessible playback controls.

## Exercise 1.2

- [x] Initialize Express 5 backend.
- [x] Configure MongoDB connection.
- [x] Implement EvidenceReel schema.
- [x] Implement GET and PATCH endpoints.
- [x] Seed demonstration data.

## Sprint 2

- [x] Integrate frontend and backend.
- [x] Verify offscreen video auto-pause.
- [x] Test concurrent endorsement requests.
- [x] Run lint and production build.
- [x] Inspect QA captures; delegate submission screenshots to user (no evidence PDF).
- [x] Update shared README and AI audit.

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
- [x] A12: Finalize shared docs, task checklist and submission screenshot instructions.

## Final acceptance

- [x] More than 10 implementation commits for each 1.1 and 1.2, all pushed.
- [x] React 19 frontend and Express 5 / Mongoose 8 backend operate together.
- [x] Real video files verified at 60fps; no claim of real PUBG footage for generated demos.
- [x] Offscreen videos pause; observer and fetch cleanup verified.
- [x] Real MongoDB stress test proves no lost endorsement updates.
- [x] Strict lint, tests and production build pass.
- [x] Lab04 unchanged/untracked and Exercise 0 preserved.
- [x] Shared README/audit updated; screenshot capture delegated to user.

## Final verification record

- 40 unit/integration tests across 18 files, strict lint and production build passed.
- 7 Chrome full-stack checks passed, including real video progression, offscreen pause, rapid scroll, actual database endorsements, load retry, responsive accessibility, keyboard and reduced motion.
- Three generated MP4 files: 60fps, 360 decoded frames each. Illustrative telemetry provenance is documented in the shared README.
- Real MongoDB: 100 simultaneous successful PATCH requests produced every successive counter value and the exact final persisted total.
- Persistent local-stack smoke passed for MongoDB, non-destructive seed, API, Vite and proxy; owned processes were closed.
- Desktop/390px/320px QA captures inspected. Submission screenshots delegated to user.
- Protected boundary: 654 original/current Lab04 files, zero path/hash differences, no tracked Lab04 paths; no Exercise 0 changes.
- Git sequence: initial plan + B01–B12 + A01–A12, committed and pushed incrementally.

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

- A12: Shared docs and audit finalized: 40 tests, seven real-stack Chrome checks, startup smoke, 60fps media verification and unchanged protected work; submission captures assigned to user.

## Follow-up: desktop portrait frame

- [x] P01: Bind the desktop feed width to its viewport-based height at 9:16; retain mobile full-viewport layout, snap and cover playback; verify desktop/mobile geometry and controls.

- P01 plan: user reported the desktop reel appeared square. The previous grid width and feed height were independent; adjust the desktop frame proportions without replacing the approved videos.

- P01 result: desktop outer feed ratio verified at 9:16 at 1440×900, 1366×768, 1280×720 and 1024×768. Mobile 390×844/320×760 retains full available viewport height. All six checks passed cover/snap, actual visible-only playback, no horizontal overflow, minimum 44px controls and axe; lint/build passed. QA captures inspected; no submission PDF generated.

## Follow-up: user-provided videos

- [x] V01: Inspect the three original MOV files, record actual stream metadata and protect raw originals from Git.
- [x] V02: Convert the first up-to-60 seconds of each source to browser-compatible portrait MP4, preserve honest FPS metadata, and verify decoded outputs.
- [x] V03: Replace Exercise 1 feed media and migrate existing local records without resetting IDs or endorsement counters; do not invent clip identities or telemetry.
- [x] V04: Verify real browser playback, duration, seeking, scroll/pause, mobile layout and document actual source limitations; update shared README/audit and push.

- Video plan: user authorized importing exactly the three files in root `video/`, taking 00:00–01:00 when longer than one minute. Preserve all original bytes. Source player/map/credit information is not yet supplied and must not be guessed.

- V01 result: source files (sorted by filename) are 94.6s H.264 576×1026, 52.3s HEVC 576×1024 and 68.266667s H.264 576×1012. All three are 30fps with AAC audio. Source SHA-256 manifest recorded locally; root `video/` is ignored. Actual first-frame previews inspected; source clips are unrelated to the earlier esports demonstration labels.

- V02 result: user-clip-01/02/03.mp4 are H.264/yuv420p + AAC, 576×1024 at native 30fps; durations 60/52.3/60 seconds and decoded frame counts 1800/1569/1800. Fit/pad preserves content instead of cropping. Source hashes unchanged. Active manifest records measured metadata; generated 60fps demos keep a separate demo manifest. User clarified any clip is acceptable for this demo; neutral Video 01/02/03 labels will avoid the old esports claims.

- V03 result: neutral Video 01/02/03 fixtures use measured 30fps and null unknown player/map/recoil/sync. Client/schema/ticker render unknown values safely; the collection label derives actual FPS. Explicit migration updated the three local IDs, verified existing counters unchanged, and leaves unrelated records alone. Repeat-migration integration test passed; full lint, 43 tests in 19 files and production build passed.

- V04 result: Chrome verified all three source URLs, exact durations/dimensions, seeking to second 40 and back, visible-only playback during scroll, byte-range HTTP 206 and no page/media errors. Mobile 390/320px axe and visual QA passed; source hashes unchanged. Shared README/audit explain the active 30fps set and retained 60fps demos. No evidence PDF generated.
