# AI failure audit · Lab05

## Exercise 1 final verification

- 40 unit/integration tests, strict lint and production build passed; real local MongoDB verifies startup, seed preservation and 100 simultaneous atomic increments.
- Seven Chrome full-stack checks passed, including rapid-scroll offscreen pause, mutation/error feedback, failed-load retry, keyboard, responsive axe checks and reduced-motion behavior.
- Browser tests use an isolated real database; a separate smoke test verified the persistent local development launcher.
- Three approved synthetic demo MP4s were fully decoded and verified at 60fps / 360 frames each. Synthetic telemetry and player associations are documented rather than represented as real evidence.
- Visual QA inspected desktop/mobile captures. No Lighthouse score or actual device frame-delivery benchmark is invented.
- All 654 Lab04 path/hash pairs are unchanged, no Lab04 files are tracked, and completed Exercise 0 has no changes.
- Screenshots for submission are assigned to the user; no evidence PDF was generated.

## Exercise 1 · Preserve the original startup exception

- Context: add a one-command launcher for MongoDB, seed, API and Vite.
- Observed: ESLint 10 `preserve-caught-error` rejected two replacement startup errors thrown inside a catch block without their original cause.
- Correction: attach `{ cause: error }` to those errors while keeping user-facing startup output free of connection details.
- Verification: strict lint passed; the launcher passed a real local MongoDB/API/seed/Vite/proxy smoke test. Seven Chrome acceptance checks passed against another isolated real MongoDB instance.

## Exercise 1 · Mongoose upsert mutates update input

- Context: seed approved immutable reel fixtures using `$setOnInsert` without overwriting counters.
- Broken snippet: `{ $setOnInsert: record }` with an `Object.freeze()` fixture.
- Observed in real MongoDB integration setup: `TypeError: Cannot add property __v, object is not extensible`; the earlier mock-only seed contract test did not expose Mongoose's update decoration.
- Cause: Mongoose decorates the update payload with its version key; an immutable domain fixture cannot be passed directly to that mutable API boundary.
- Correction: `{ $setOnInsert: { ...record } }`; add a regression assertion that the actual update payload is a separate object.
- Verification: real persisted GET/schema/seed tests passed after the fix; reseeding preserved existing endorsements. The 100-request concurrent increment test also passed against real MongoDB.

## Exercise 1 · Git ignore line-ending gate

- Context: add an ignore rule for project-local MongoDB storage.
- Observed: staged whitespace checking rejected CRLF lines in the existing root `.gitignore`; the MongoDB launcher test itself passed.
- Correction: normalize only selected text files to LF before staging, preserve video binaries, and retry the uncommitted task. No empty commit was used.
- Verification: B08 was committed and pushed after the whitespace check passed.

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

## TEST-01 · Exact text locator included a decorative arrow

- Context: browser acceptance test for opening a card disclosure after filtering.
- Broken test: `page.getByText('Thông tin hồ sơ', { exact: true }).click()`.
- Observed: Playwright timed out after 30 seconds; the separate keyboard disclosure test passed.
- Cause: exact text matching also includes the summary's decorative arrow text, even though it is hidden from assistive technology with `aria-hidden`.
- Correction: target the native `summary` element when there is exactly one filtered card: `page.locator('summary').click()`.
- Verification: the corrected full workflow, keyboard and reduced-motion browser tests passed. Application disclosure behavior was not changed to satisfy an incorrect test locator.

## SETUP-04 · npm.cmd argument forwarding on Windows

- Context: request QA captures for a subset of responsive tests.
- Failed command: a regex argument containing a pipe reached the child Windows command processor as a pipeline; `390px` was interpreted as a command.
- Cause: npm.cmd's nested command-line argument forwarding did not preserve this shell-sensitive regex as intended.
- Correction: run the small responsive suite without that regex argument.
- Verification: all five responsive checks passed, and temporary screenshots were visually inspected. No production command uses the failed pattern.

## Toolchain maintenance

The initial ESLint 9 install warned that the major version was out of support. Updated ESLint and `@eslint/js` to the current supported major (10) before final verification. The lockfile records exact installed versions.

## APP-01 · Brand accessible name omitted visible edition text

- Context/prompt: implement the responsive Evidence Archive shell with accessible navigation.
- Broken snippet: `<a className="brand" href="./" aria-label="Evidence Archive · Trang chủ">…ARCHIVE / 05…</a>`.
- Observed: axe reported `label-content-name-mismatch` (WCAG 2.5.3) in desktop/mobile and dark/light modes.
- Root cause: the explicit ARIA name replaced native visible text but omitted the visible `/ 05` edition, affecting speech-control label matching.
- Corrected diff: remove the unnecessary `aria-label`; let the complete visible link text provide its accessible name. Add a component regression assertion for that visible name.
- Verification: all five accessibility checks passed after the fix (desktop/mobile, dark/light, empty results and guide); all 55 unit/integration tests and strict lint passed. No axe rule is disabled or excluded.

## Exercise 0 final verification

- Pure reducer and source-array initialization: verified by deterministic replay, deep-freeze, invalid-action and state-transition tests.
- Pagination: derived during render, correct first/last/empty/stale pages; no secondary synchronization effect.
- Split Context: independent state/dispatch values; stable dispatch-only ThemeToggle verified with actual React Profiler callbacks during page and filter updates.
- Responsive and accessibility: 13 focused Chrome checks passed; visual QA inspected desktop/mobile dark/light. No Lighthouse score or complete manual WCAG audit is claimed.
- Lab04: all 654 files match the pre-implementation path/hash manifest; zero reference files tracked by Git.
- Submission evidence: user captures screenshots and DevTools recordings; no evidence PDF generated.


## Exercise 2 · observed implementation corrections

- The initial B01 task runner stopped because the public environment template was missing; no commit was made by that failed run. Restored a blank `.env.example` without modifying the user's local `.env`, then reran validation and committed.
- Replica-set tooling initially imported an undeclared top-level `mongodb` package. The installed driver is nested under Mongoose; switched to the supported `mongoose.mongo.MongoClient` export. Real primary-election tests then passed.
- An intermediate GET-only API snapshot retained an unused Pusher argument; strict lint caught it before commit. Removed it until the private authorization route was introduced.
- Stream startup cleanup now closes a cursor when initial watch initialization fails. Regression tests cover initialization failure, resume-token recovery and failed publication replay.
- Real Google popup and hosted Pusher checks must remain pending until the user's Firebase Admin JSON and interactive sign-in are available. Mock token tests do not establish actual Google authentication.


## Exercise 2 · snapshot and stream recovery corrections

- Reconnect snapshot handlers initially referenced the mutable latest AbortController. An older transport response could finish after replacement and clear the new loading state. Capture the controller per request and ignore aborted results. A deferred-response regression test confirms the older snapshot is ignored.
- Review identified a first-publication recovery gap: before any successful insert there was no saved resume token. Capture the initial post-batch token after an empty watch batch, then advance only after successful delivery/empty batches. A real MongoDB test fails the first Pusher call and verifies the same insert is delivered after reopening the stream.

## Exercise 2 · accessibility findings and corrections

- Initial Chrome/axe checks reported insufficient contrast on message times (3.91:1) and footer text (4.32:1). Darkened the affected text colors; no axe rules disabled.
- A desktop conversation with 25 messages exposed `scrollable-region-focusable`. Added `tabIndex={0}` to the labeled message log, allowing keyboard users to scroll the conversation. Final desktop and mobile checks passed.

## Exercise 2 · final evidence boundaries

- Final verification: 30 unit/integration tests in 19 files, 6 Chrome acceptance checks, strict lint and production build passed.
- Browser acceptance uses real local WebSockets/Pusher SDKs/replica-set Change Streams with an isolated broker and injected identity fixture. It does not claim to automate Google account selection.
- Google accepted the user's Admin credential; provider status changed from HTTP 404 to enabled after the user configured it. Two SDK clients received a real hosted Pusher private event. The user separately signed in with Google and confirmed real two-tab chat works. No credentials, access tokens or service-account JSON were printed or committed.
- All 654 Lab04 path/hash pairs remain unchanged. Exercise 0/1 have no changes; Exercise 3 remains untouched/untracked. Submission screenshot capture is assigned to the user, and no evidence PDF was created.


## Exercise 3 · API compatibility review

- The supplied PDF uses an early navigator-based WebMCP proposal. Actual Chrome 158 capability probing found `document.modelContext` with `registerTool/getTools/executeTool`, without `navigator.modelContext`. Implemented feature detection, current inputSchema/annotations and registration AbortSignal, retaining a separately tested legacy adapter.
- Native read-only execution and logout cleanup passed on the installed Chrome; no fabricated browser API or production polyfill was used. Official current and early API references are in README.
- Evidence search uses the existing user-approved demonstration fixtures, not invented real telemetry or player event history.


## Exercise 3 · observed corrections during consent integration

- A Playwright exact-label lookup for the evidence map select timed out despite the browser exposing the correct combobox name. Changed the locator to `getByRole('combobox', {name:'Bản đồ', exact:true})`. The corrected native/unsupported search checks passed; application search behavior did not need alteration. The earlier A11 native search/cleanup check passed immediately; the unsupported-browser acceptance locator was corrected before final verification.
- React's strict lint rejected a mutable `active` variable captured inside a render-time memo. Moved the imperative lifecycle state into the external `createSupportScope` factory. Scope activation/deactivation supports StrictMode effect replay; changed rooms invalidate stale tool callbacks. No lint rule was suppressed.
- One ad hoc test command duplicated the script's existing `--configLoader native` option, so the CLI rejected it before running tests. The task runner uses the single configured option; subsequent targeted checks passed.
- Native Chrome checks verified that rejected requests, synthetic approval clicks, invalid fields, cross-room requests and canceled pending approval produce zero POST requests. Approved native execution produced one persisted document and delivered it to the second tab. These use native WebMCP with an explicitly injected test identity/local Pusher broker; hosted service verification is recorded separately.


## Exercise 3 · final verification and evidence boundaries

- 59 unit/integration tests in 37 files, 16 Chrome acceptance checks, strict lint and production build passed. Lighthouse Accessibility measured **100/100** on the authenticated workspace. Separate native approval dialog audits passed at 1440/390/320px with real keyboard input. No axe rule is disabled.
- Current Chrome 158 supports native document-based WebMCP only when experimental web platform features are enabled in this environment. The default-feature probe returned false; the enabled-feature probe and actual getTools/executeTool tests passed. README explains the required feature flag and preserves manual fallback.
- Native protocol tests used actual WebMCP with a test identity and local Pusher broker; real configured Google/Pusher connectivity was tested separately. The user confirmed actual Google login and hosted two-tab chat at the Exercise 3 URL. No mock identity is available through the production entry.
- Native denial/cancellation/synthetic clicks produced no POST. One approved action persisted once and broadcast to the other tab. Real replica-set regression confirms recovery after first-publication failure. No automatic retry of uncertain writes is performed.
- React StrictMode replay, room change, logout/unmount, delayed registration and partial failure have lifecycle tests. Approval data is frozen; untrusted fields cannot provide consent or sender identity.
- Evidence/metrics reuse previously approved demonstration values only. No real telemetry or tournament findings are invented.
- All 654 Lab04 files match the baseline; Exercise 0/1/2 are unchanged. Private local configuration is ignored. The user captures submission screenshots; no evidence PDF was created.

## Exercise 1 follow-up · desktop frame proportions

- User observed that the desktop reel looked square. The original grid independently chose up to 480px width while the frame height followed the viewport, so the 9:16 media source did not guarantee a 9:16 outer frame. Existing checks covered snap/cover but omitted aspect ratio.
- Correction: derive desktop grid width from the same frame-height variable at 9:16; preserve the mobile viewport layout. Six viewport checks now confirm geometry, actual playback during scrolling, control sizes and axe; lint/build passed. Desktop/mobile QA captures were inspected.
- The temporary axe harness initially used `browser.newPage()`, which prevents axe from opening its analysis page. Changed the harness to an explicit `browser.newContext()` and `context.newPage()`; all six accessibility checks passed afterward. No axe rule was disabled.


## Exercise 1 user videos · manifest loading and metadata correction

- The three supplied MOV sources are 30fps, not 60fps. Conversion preserves real 30fps and the first up-to-60 seconds; no duplicated-frame export is presented as native 60fps. General animation clips receive neutral titles and unknown esports metadata instead of retaining Himass/TanVuu/recoil claims.
- Initial fixtures used `fs.readFileSync(new URL(..., import.meta.url))` to load media metadata. Four jsdom suites failed because Vite rewrote that URL to an HTTP asset URL. Replaced the filesystem dependency with a JSON module outside public/, synchronized by the import script. All 43 tests then passed; no tests were removed or weakened.
- The temporary browser range-request check initially used a relative request URL without configuring baseURL. Updated that harness request to the absolute local URL; media playback/seek/mobile checks and HTTP 206 range verification passed.
- Conversion verified actual decoded frames, codecs, dimensions, durations and original SHA-256 hashes. The explicit database migration updates only known media metadata and preserves endorsement counters; a real MongoDB regression test covers idempotent repetition and unrelated records.
