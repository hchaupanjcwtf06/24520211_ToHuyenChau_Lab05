# Lab05 · 24520211 · Tô Huyền Châu

One repository contains a separate directory for each exercise. Exercise 0 and Exercise 1 are tracked below.

| Exercise | Directory | Task decomposition |
| --- | --- | --- |
| 0.1, 0.2 and Sprint 1 | [exercise 0](exercise%200/) | [TASK_DECOMPOSITION](exercise%200/TASK_DECOMPOSITION.md) |
| 1.1, 1.2 and Sprint 2 | [exercise 1](exercise%201/) | [TASK_DECOMPOSITION](exercise%201/TASK_DECOMPOSITION.md) |
| 2–3 | Reserved directories | Added when those exercises begin |

## Working rules

Read [project-rules.md](project-rules.md). Task decomposition precedes implementation, is updated continuously, and accompanies incremental commits. This README and [AI_FAILURE_AUDIT.md](AI_FAILURE_AUDIT.md) are shared across the repository.

The Lab04 reference inside Exercise 0 is read-only and excluded from Git. The new implementation lives beside it, not inside it. The user will capture screenshots; no evidence PDF is generated.

## Run Exercise 0

Requires Node.js 20.19+ or 22.12+ (verified environment: Node.js 24). In a terminal:

```powershell
cd "exercise 0"
npm.cmd ci
npm.cmd run dev
```

Open the local URL printed by Vite. PowerShell users can use `npm.cmd` to avoid the machine's restriction on running `npm.ps1`; no execution-policy change is needed.

```powershell
npm.cmd run lint
npm.cmd test
npm.cmd run build
```

## Exercise 0.1 · Lab04 migration

Source reference: `exercise1/src/components/FormContext.jsx`, `InputField.jsx`, `PeopleLayout.jsx`, and `hooks/useForumMessages.js` inside the local Lab04 folder. No reference files are edited or copied wholesale.

| Lab04 pattern | Exercise 0 upgrade | Verification |
| --- | --- | --- |
| `useState` plus `{ values, handleChange }` in one FormContext | Pure `appReducer` and separate `AppStateContext` / `AppDispatchContext` | Frozen-input, deterministic replay, no-op and provider integration tests |
| State and callbacks delivered to every consumer | Stable reducer dispatch and memoized dispatch-only ThemeToggle | React Profiler callbacks remain unchanged when other state updates |
| DOM theme must follow an external state | `useDocumentTheme(state.theme)` effect outside the reducer | StrictMode, theme round-trip, previous-attribute restoration tests |
| Accessible labels and provider guards | Guarded hooks, semantic buttons, skip link and labelled navigation | Context boundary and workspace navigation tests |
| Lab04 people master/detail routes and forum | Purpose-built Evidence Archive shell for Sprint 1 | Tab navigation integration test |

The old people/forum screens are references, not Exercise 0 deliverables. Exercise 0 is client-side and has no API keys or backend requirement. No pagination arrays will be synchronized through effects. `useEffect` remains appropriate for document theme synchronization.

### Capture Profiler evidence

Run Vite in development mode and visit `http://127.0.0.1:5173/?profile=1`. The console prints real React `<Profiler>` mount/update callbacks for ThemeToggle. Development StrictMode can cause more than one initial mount observation; compare the baseline with subsequent page changes, rather than requiring a specific mount count.

For the requested React DevTools screenshot: open the Profiler tab, enable “Record why each component rendered”, record, change archive pages, and stop. ThemeToggle should have no update renders. Automated React Profiler verification is implemented; the user's DevTools recording/screenshots are captured separately.

## Exercise 0.2 · Evidence dashboard

The archive includes 12 local evidence records, search, player/stage filters, 3/6/9 records per page, previous/next and numbered pages, empty-result recovery, native card disclosures, dark/light themes, and keyboard navigation.

| PDF requirement | Implementation |
| --- | --- |
| Array source data initialized correctly | Immutable `evidenceList` fixture array in `src/state/initialState.js` |
| Zero-effect filtering and pagination | Pure `filterEvidence` / `paginateEvidence`; `useMemo` derives filters during render; `EvidenceGrid` slices during render |
| No stale page after filter changes | Filter and page-size reducer actions reset `currentPage` in the same transition |
| Safe empty/oversized pages | `Math.max(1, Math.ceil(...))`, pure page clamping, zero item bounds |
| Stable document keys | `key={clip._id}`; reorder test preserves each card's disclosure state |
| Responsive Sprint 1 shell | CSS container queries for the allocated workspace and evidence-grid widths; 3/2/1 columns |
| No rigid 800px canvas | Fluid grid, `minmax(0, 1fr)`, `clamp()` heading, `min-height: 100dvh` |
| Accessible input/action controls | Native controls, visible labels, `aria-pressed`, `aria-current`, polite result announcements, focus outlines, skip link, minimum 44×44px targets |
| ThemeToggle isolated from page shifts | Dispatch-only memoized consumer; real React Profiler checks in component tests and Chrome |

No source array is copied into a second `useState` via an effect. The only application `useEffect` synchronizes the document theme. Since Exercise 0 uses local synchronous fixtures and makes no HTTP requests, no artificial fetching effect or AbortController is introduced. Fetch cancellation belongs with a real asynchronous data source when it is added in a later exercise.

### Fixture provenance and scope

The user explicitly approved fake data and no on-screen fixture label. Titles, durations, map/stage assignments and notes are local fixtures for testing this interface. The three landscape previews are original SVG illustrations in `EvidenceCard.jsx`; they are not footage captures. No real ban chronology, tournament statistics or verified telemetry is asserted by these fixtures. No remote image, API credential, authentication service or video backend is needed for Exercise 0.

Exercise 1 extends these patterns for video playback and atomic counters below. Exercises 2–3 (real-time chat, authentication and WebMCP) remain separate work.

## Exercise 1.2 · Reels API

Run commands in `exercise 1/`. Node.js 24 and the installed MongoDB 8.3 binary were used for verification. Use `.env.example` as the configuration reference; credentials are not needed for the isolated local database.

```powershell
cd "exercise 1"
npm.cmd ci
# Terminal 1: MongoDB on loopback port 27018, project-local storage
npm.cmd run db
# Terminal 2: insert missing demo records; existing counters are preserved
npm.cmd run seed
npm.cmd run server
```

`MONGOD_BIN` overrides the installed MongoDB executable path. `MONGODB_URI` and `PORT` override the default database and API port (3002). Database files/logs live in ignored `.local-data/`. Existing databases and the standard port 27017 are not changed.

| Endpoint | Contract |
| --- | --- |
| `GET /api/health` | 200 when MongoDB is connected; 503 otherwise |
| `GET /api/v2/reels` | Stable order by `position`, then `_id` |
| `GET /api/v2/reels/:id` | Single stored document; 400 malformed ID / 404 missing |
| `PATCH /api/v2/reels/:id/endorse` | No editable body; one `$inc: { endorsements: 1 }`, `new: true`, `runValidators: true`; returns updated document |

The Mongoose 8 schema uses numeric nonnegative `endorsements`, telemetry fields, timestamps and compound indexes. Express 5 handles rejected async routes through JSON error middleware. Each successful PATCH counts once; this exercise does not implement the distinct-voter signature/idempotency capstone from Homework 1.

Verification uses real `mongod` processes on temporary ports, not an in-memory JavaScript model. One test sends 100 simultaneous HTTP PATCH requests, verifies every response count, and checks the final persisted total. A separate check proves reseeding preserves counters.

To reproduce the stress demonstration against the running development API (this increases the first demo reel's counter):

```powershell
npm.cmd run stress -- 100
```

Frontend integration and final browser verification are recorded in the Exercise 1.1 section below.

## Exercise 0 · Verification results

Verified on the provided Windows environment with installed Google Chrome:

| Check | Result |
| --- | --- |
| `npm.cmd run lint` | Passed with zero warnings (ESLint 10) |
| `npm.cmd test` | 55 passed across 17 unit/integration test files |
| `npm.cmd run build` | Vite production build passed |
| Responsive Chrome checks | 5 passed: 1440/1024/390/320px plus independent container resizing |
| Browser workflows | 3 passed: full archive flow/Profiler, keyboard use, reduced-motion preference |
| axe automated accessibility | 5 passed: desktop/mobile dark/light with open details, empty results and guide |
| Visual QA | Dark/light desktop and mobile captures inspected; no clipped text or overlapping layout observed |
| Lab04 boundary | 654 file paths and SHA-256 hashes match the pre-implementation baseline; 0 tracked reference paths |

The 13 browser checks were executed in focused runs. Automated axe checks do not constitute a complete manual WCAG audit or a Lighthouse score claim.

To repeat browser verification, install Google Chrome and run:

```powershell
cd "exercise 0"
npm.cmd run test:browser
```

The Playwright runner starts its own local Vite server on port 5173, uses the installed Chrome channel, and leaves generated traces/reports ignored by Git. Optional QA captures can be enabled with `$env:CAPTURE_QA = '1'`; captures go into the ignored root `tmp/` directory. No PDF evidence is generated.

### User screenshot checklist

Capture the submission evidence in your own browser:

1. Open the archive at desktop width and show the two separate Context providers in React DevTools Components.
2. Record a Profiler session while moving from page 1 to page 2. Select ThemeToggle and show that it has no update render. `/?profile=1` also exposes actual Profiler callbacks in the development console.
3. Filter by Himass, choose a round, and search a map. Show correct counts and automatic return to page 1.
4. Search an unmatched term, show the empty state, then use “Đặt lại bộ lọc”.
5. Show the one-column mobile layout, the light theme and the keyboard focus outline.
6. Show Git history and the continuously updated [task decomposition](exercise%200/TASK_DECOMPOSITION.md).

User DevTools recordings and submission screenshots are delegated to the user, as requested. Their capture is not falsely reported as an automated result.

## Exercise 0 · Git history

The history contains an initial planning commit, 12 incremental Exercise 0.1 commits (`ex0.1`), and 12 incremental Exercise 0.2 commits (`ex0.2`). Every implementation task updates its task decomposition before commit and is pushed to the shared GitHub repository. Review the actual history with `git log --oneline`; neither the ignored Lab04 reference nor dependencies/build outputs are published.

## Exercise 1.1 · 60fps Reels and Sprint 2

The frontend extends Exercise 0's pure reducer and split state/dispatch design in a separate application. It fetches the real Express API, uses document `_id` keys, cancels owned requests on unmount, and derives the current-reel panel during rendering.

Fast local start (Node.js 24 and an installed MongoDB executable):

```powershell
cd "exercise 1"
npm.cmd ci
npm.cmd run dev:full
```

Open **http://127.0.0.1:5174/**. The launcher reuses an available configured database or starts the isolated local MongoDB on 27018, seeds only missing records, starts the API on 3002, and starts Vite with an API proxy. Ctrl+C stops processes it owns. An explicit custom `MONGODB_URI` that is unavailable produces a startup error rather than silently switching databases. `.env` is optional; use `.env.example` for local overrides.

For separate terminals, use the backend commands above and `npm.cmd run dev` for the frontend. The production build is created by `npm.cmd run build`; it still needs a running API and an `/api` reverse proxy when hosted outside Vite.

| Requirement | Implementation and verification |
| --- | --- |
| Vertical viewport reels | `100dvh`-based available viewport height, native `scroll-snap-type: y mandatory`, full-size `object-fit: cover` videos |
| Autoplay lifecycle | IntersectionObserver threshold 0.75; below-threshold/offscreen/tab-hidden video pauses; active document is updated by a stable callback |
| Guarded playback | Rejected `play()` promises produce manual-play feedback; late resolutions are paused when the reel is no longer visible; observer/listener cleanup verified |
| Human controls | Native play/pause, mute/unmute, global autoplay and ticker pause buttons; visible keyboard focus and minimum 44×44px targets |
| Native marquee | `translate3d` keyframes, a user pause control and `prefers-reduced-motion` static fallback; no legacy ticker/MUI dependency |
| Real API integration | AbortController cleanup; loading/error/empty/retry states; server-returned endorsement counts; pending click deduplication and visible mutation errors |
| Race-safe counters | Database `$inc`; 100 simultaneous HTTP requests returned all expected successive values and the exact persisted final count |

### Media provenance

The active feed now uses the three MOV clips supplied by the user in ignored root `video/`, converted to local `public/media/user-clip-01/02/03.mp4`. They are **576×1024, H.264/yuv420p + AAC, native 30fps**, with durations **60 / 52.3 / 60 seconds**. The import takes at most 00:00–01:00, fits/pads into 9:16 without cropping content, preserves visible source watermarks and leaves original bytes unchanged. The active `manifest.json` records measured source/output metadata, decoded frame counts and source SHA-256 hashes; the server metadata copy is synchronized by the import command.

These are general user-selected Reels demos, not Himass/TanVuu gameplay or measured recoil evidence. Unknown player/map/recoil/sync are null and display without invented values. Titles are Video 01/02/03; the collection FPS label derives actual metadata. The original source is 30fps, so this active sample set is not presented as meeting the PDF's native 60fps media criterion.

The previously verified generated **60fps / 360-frame / 6-second** motion demos remain available as `demo-*.mp4`, with a separate `demo-manifest.json`. `npm.cmd run media:generate` regenerates those demo assets without overwriting the active user-media manifest.

To re-import the same three local MOV files, run `npm.cmd run media:import` from `exercise 1`. Then run `node --env-file-if-exists=.env server/replace-media.js` against the intended local database to activate current metadata for the three known IDs. This explicit migration preserves endorsement counters and unrelated records. Normal seed remains insert-only. Raw source files stay ignored; processed web assets are committed.

### Exercise 1 verification

| Check | Result |
| --- | --- |
| Strict lint and production build | Passed |
| Unit/integration suite | 40 passed across 18 files; real MongoDB startup, schema/API/seed/concurrency included |
| Chrome full-stack acceptance | 7 passed: visible/offscreen and rapid-scroll playback, persistent endorsements/error recovery, load retry, 1440/390/320px layout and axe checks, keyboard/reduced motion |
| One-command startup smoke | Persistent local MongoDB, seed, API health, Vite and proxy all passed; owned processes closed |
| Visual QA | Desktop, 390px and 320px captures inspected; no clipped controls or horizontal overflow |
| Protected work | Exercise 0 has no diff from its completed commit; all 654 Lab04 path/hash pairs unchanged; no Lab04 file tracked |

```powershell
npm.cmd run check
npm.cmd run test:browser
```

Browser tests start a separate real MongoDB instance on a temporary port and an isolated seeded database; their endorsement requests do not reset or change your development collection. Tests require installed Google Chrome and MongoDB (`MONGOD_BIN` if the default local executable path differs). Passing axe checks is not a claim of a complete manual WCAG audit or a measured Lighthouse score.

### Exercise 1 submission screenshots · user capture

1. Open the reels page and show the active user clip plus playback and endorsement controls. For the original 60fps demo verification, use the separately retained demo assets/manifest; the uploaded clips are 30fps.
2. Scroll rapidly through the three reels. In DevTools, show that only the visible video's `paused` property is false; others are true.
3. Show mobile layout, keyboard focus and the reduced-motion static ticker.
4. Show the GET response and a PATCH response with the incremented numeric counter.
5. Run `npm.cmd run stress -- 100` against the development API and capture `before`, `after` and `expected` (this intentionally increases that counter).
6. Show this exercise's task decomposition and the incremental Git history.

No evidence PDF is generated. The user captures submission screenshots. Exercise 1 adds **25 commits**: its initial task plan, 12 `ex1.2` backend commits and 12 `ex1.1` frontend commits, with task updates and pushes throughout. The repository now contains 50 commits including the completed Exercise 0 history.


## Exercise 2 — Common Room

React 19 chat with two isolated private Pusher rooms, modular Firebase Google authentication, Express 5 and Mongoose 8. The server verifies Firebase ID tokens and derives sender identity from verified claims. Messages are persisted before MongoDB replica-set insert Change Streams broadcast them; POST handlers do not directly broadcast. History and live events deduplicate by MongoDB document ID.

### Local services

Run commands from `exercise 2`. Install dependencies with `npm.cmd install`. Copy `.env.example` to the ignored `.env` only when no local configuration exists. Fill your Pusher Channels app credentials and Firebase web configuration. Enable Google sign-in and add the development hostname to Firebase authorized domains. Place your project's Firebase Admin service-account JSON in ignored `.local-data/firebase-admin.json` and set `GOOGLE_APPLICATION_CREDENTIALS`; never commit or paste that JSON. The web Firebase project and server Firebase project must match. Pusher client key/cluster must match the server app.

`npm.cmd run dev:full` starts isolated MongoDB replica set `lab05ex2` on **27019**, API **3003**, and frontend **5175**. MongoDB 8.3 is detected at the installed Windows path; override `MONGOD_BIN` when necessary. Local data stays ignored. Separate terminals may run `npm.cmd run db`, `npm.cmd run server` and `npm.cmd run dev`. A custom remote replica-set URI may be used with separate server/frontend startup. Existing services on 27017/27018 and previous exercises remain untouched.

API: authenticated `GET/POST /api/rooms/:roomId/messages`, authenticated private-channel `POST /api/pusher/auth`, and public `GET /api/health`. Room IDs are `appeal` and `tactical`; POST accepts only `{text}` (1–2000 trimmed characters). Missing/invalid bearer tokens return 401. History returns the latest 100 persisted messages in chronological order. Stream failures resume from the last delivered token; transient replay is deduplicated in the UI. Expired oplog resume tokens require operator intervention/restart and history reconciliation; this is not an unlimited durable delivery queue.

Backend tests use a real installed MongoDB replica set on temporary ports. Token claims and Pusher delivery are injected doubles in API/stream unit tests, explicitly distinct from live Google/hosted Pusher verification. Run `npm.cmd run check`; browser acceptance instructions/results follow below when verified.

References: [Firebase Admin ID-token verification](https://firebase.google.com/docs/auth/admin/verify-id-tokens), [Pusher connection lifecycle](https://pusher.com/docs/channels/using_channels/connection/), [Mongoose Change Streams](https://mongoosejs.com/docs/8.x/docs/change-streams.html).


### Exercise 2 verification and architecture

| Check | Result / evidence boundary |
| --- | --- |
| Strict lint / production build | Passed |
| Unit and integration tests | 30 passed in 19 files; actual local MongoDB replica sets |
| Chrome acceptance | 6 passed: 25-message two-tab delivery, one active socket per tab, room isolation, reconnect/history deduplication, logout cleanup, 401, 1440/390/320px layout and axe checks |
| Real Firebase configuration | Admin credential accepted by Google OAuth; Google sign-in provider enabled |
| Hosted Pusher | Two real private SDK connections received the same event using the user's app; no chat records created by connectivity script |
| Actual Google popup + two-tab hosted chat | User performed this check in the real app and confirmed “ok rồi dùng tốt” on 2026-11-30 |
| Protected reference | 654 Lab04 path/hash pairs unchanged; no Lab04 file, local secret or Admin JSON tracked; Exercise 0/1 unchanged |

The browser suite uses real Pusher client/server SDKs, real local WebSockets and real MongoDB Change Streams, with an explicitly isolated protocol broker and identity fixture. Those tests do not substitute for Google popup/hosted-service verification; the real-service and user-confirmed checks are listed separately above. Test entry/identity code exists under `tests/browser` and is injected only by the test Vite server, never by the production entry. No fake sign-in bypass is available in the application.

`useRealtimeRoom` depends only on `[roomId, dispatch]`; message updates do not recreate the socket. Teardown unbinds the channel and connection listeners, unsubscribes the room, aborts history requests, and disconnects the client. Re-subscription reconciles the latest 100 messages after reconnect. The pure reducer merges snapshot/live/POST responses by stable `_id`, preserves source data and computes ordering without duplicate messages. The memoized composer consumes dispatch/services contexts only, keeps its own draft, prevents pending duplicate sends and retains the draft after errors. Message text uses React escaping. The scrolling message log is keyboard-focusable; reduced-motion uses immediate scrolling.

The server checkpoints the initial MongoDB post-batch resume token before the first insert. A real replica-set regression test confirms the first message is replayed when its initial Pusher publication fails. Checkpoints advance only after successful delivery (or an empty batch), allowing at-least-once replay without silent loss from transient publication failure.

From `exercise 2`:

```powershell
npm.cmd run check
npm.cmd run test:browser
node --env-file=.env scripts/check-services.js
```

The connectivity script uses your configured Google/Pusher services, prints statuses only, opens two temporary private SDK connections and closes them afterward. Browser tests use temporary replica-set data and do not reset your development collection. Automated axe checks do not establish a complete manual accessibility audit.

### Exercise 2 submission screenshots · user capture

1. Show Google sign-in and the signed-in Common Room interface at **http://127.0.0.1:5175/**.
2. Open two authenticated tabs in the same room, send messages and show delivery in both tabs. Switch one tab to the other room and show isolation.
3. In DevTools Network → WS, preserve the log and show one active Pusher connection while sending 20+ messages. Switch rooms and show the previous connection is closed.
4. Show the replica-set Change Stream insert pipeline, matching room broadcast and a persisted Message document. Hide local credentials.
5. Show a request without a bearer token returning 401, and the 390px layout/keyboard-focusable message log.
6. Show the completed task plan and incremental Git log. Submission captures are delegated to the user as requested; no evidence PDF is generated.

Exercise 2 contributes **26 commits**: its initial plan, 13 backend commits (including the first-publication recovery correction) and 12 frontend commits. Each completed task includes its own task-plan update and push; the final documentation commit does not retroactively mark earlier implementation tasks. The repo has 76 commits after Exercise 2.


## Exercise 3 — Agentic Common Room

Exercise 3 reuses the completed Exercise 2 React 19 split-context chat, Firebase modular authentication, verified Express 5 token boundary, Mongoose 8 replica-set Change Streams and private Pusher delivery. Its package is independent in `exercise 3`: frontend **5177**, API **3004**, MongoDB replica set `lab05ex3` on **27020**, database `lab05_exercise3`. Previous exercises and Lab04 are preserved. Run `npm.cmd install` then `npm.cmd run dev:full` from this folder. Local configuration reuses the user's existing service projects through ignored files; `.env.example` contains no credentials.

### Exercise 3.1 — evidence discovery

`searchEvidenceClips` exposes a strict JSON Schema with optional `player` (string, at most 80 characters), `map` (Erangel/Miramar/Taego or empty), and `limit` (1–20; default 12). It returns deterministic matching records, total count and explicit data provenance. Both human search and native tool execution use the same pure query. Returned records are copies; source fixtures are frozen. These 12 records reuse the user-approved demonstration catalog from Exercise 0 and make no assertion of real tournament telemetry. Read-only tool calls are limited to 100 per sliding minute per mounted tool; there is no network write.

The PDF's early API uses `navigator.modelContext`, `parameters`, top-level `readOnlyHint` and `unregisterTool`. Current Chrome 158 uses `document.modelContext`, `inputSchema`, `annotations.readOnlyHint` and a registration `AbortSignal`. The capability adapter supports both contracts, prefers the current native API and never installs a fake production global. React registers once per stable tool set, aborts current registrations or unregisters legacy names on unmount, and handles delayed registration/partial failure. Ordinary unsupported browsers retain human search/chat and show an honest availability message.

Actual local Chrome 158 native discovery/execution and logout cleanup passed with `--enable-experimental-web-platform-features`. Browser tests call the real `document.modelContext.getTools()` and `executeTool()`; native tool execution is not simulated with an injected registry. Unit tests use explicit doubles only to exercise legacy/unsupported/error lifecycles.

References: [current WebMCP design](https://github.com/webmachinelearning/webmcp), [Chrome WebMCP updates](https://developer.chrome.com/docs/ai/webmcp/updates), [early navigator API proposal](https://webmachinelearning.github.io/webmcp/docs/proposal.html). Mutation consent and final verification follow below after implementation.


### Exercise 3.2 — human-approved agent writes

`sendSupportMessage` accepts only `{roomId, message}`: known room IDs `appeal/tactical`, 1–2000 trimmed message characters, no extra approval/identity fields. It first verifies the active signed-in session and selected room, then awaits `client.requestUserInteraction`. A native interaction hook is used if offered by the legacy execution client; the current API's application-owned consent client opens the human dialog. The exact frozen room/message is shown before any POST. Only explicit approval from a trusted click or keyboard event permits dispatch. Synthetic element clicks, false/undefined decisions, malformed input, timeout, cancellation, logout and changed rooms cannot authorize a pending write. Identity/room are checked again after consent.

Approval defaults keyboard focus to rejection, traps focus inside a native modal dialog, supports Escape, restores focus and escapes message text. Tailwind CSS 4 runs through the Vite plugin; the dialog uses a CSS Module with Tailwind utilities, and Lucide provides imported SVG icons. No styled-components/phosphor dependency is used. The tool budget is 20 approved writes per sliding minute; one approval can be pending per workspace, and it expires after 120 seconds. API requests carry fresh Firebase bearer tokens, and sender identity remains server-derived. The existing human composer is an explicit human submission path; agent-tool consent is enforced in the registered browser workflow.

Approved responses and Change Stream events merge by stable `_id`, so receiving both does not duplicate the message. Real replica-set integration verifies an approved action creates one document and the first-publication retry replays the same ID after a simulated Pusher outage. Cancellation before dispatch prevents the request; an approved in-flight request may already have committed, so uncertain writes must be reconciled from history rather than retried automatically.

`public/llms.txt` is served at **/llms.txt** and describes actual schemas, endpoints, tool budgets, token boundaries, demonstration provenance and consent policy. Search results include the existing Exercise 1 illustrative FPS/recoil/sync values by map; these are not measured real-player telemetry.

### Exercise 3 verification

| Check | Result / evidence boundary |
| --- | --- |
| Strict lint and production build | Passed |
| Unit/integration suite | **59 passed in 37 files**, including real local MongoDB replica sets, auth/API boundaries, pure search, StrictMode, consent, lifecycle, quotas and stream recovery |
| Chrome acceptance | **16 passed**: real native search/discovery/cleanup, unsupported fallback, denied/synthetic/invalid/aborted writes, approved two-tab delivery, public llms.txt, 25-message socket stability, reconnect, isolation, 401 and 1440/390/320px accessibility |
| Lighthouse Accessibility | **100/100**, measured on the signed-in workspace; the passing native dialog also has separate axe/keyboard/mobile checks |
| Real service configuration | Google OAuth accepted Admin credentials, Google provider enabled, two hosted private Pusher SDK connections received the same event |
| Actual hosted app | User confirmed Google sign-in and two-tab Exercise 3 chat work: “dùng tốt nhé” (2026-11-30) |
| Preserved files | All 654 Lab04 path/hash pairs unchanged; Exercise 0/1/2 have zero diff; local secrets/Admin JSON remain ignored |

Native browser tests use actual Chrome 158 `document.modelContext`, not an injected registry. Their Firebase identity is an explicit test fixture, and Pusher uses real SDKs/WebSockets against a local protocol broker plus real replica-set Change Streams. This is distinct from the separately verified hosted-service connectivity and user-confirmed Google/chat check. The Lighthouse number is the measured accessibility category, not a claim of exhaustive manual WCAG conformance or an overall performance score. Temporary QA reports/captures live in ignored `tmp`.

From `exercise 3`:

```powershell
npm.cmd run check
npm.cmd run test:browser
node --env-file=.env scripts/check-services.js
```

### Native WebMCP demonstration and screenshot capture

The installed Chrome 158 did not expose WebMCP with default settings. For native demonstrations, enable **Experimental Web Platform features** at `chrome://flags/#enable-experimental-web-platform-features` and relaunch Chrome, or launch a development Chrome with `--enable-experimental-web-platform-features`. Use localhost/127.0.0.1 or HTTPS. The app shows honest unsupported status until the browser provides the API; manual search/chat remain available.

After signing in at **http://127.0.0.1:5177/**, open Chrome DevTools Console. The current API can discover and run the same registered tools:

```js
const tools = await document.modelContext.getTools();
const search = tools.find(tool => tool.name === 'searchEvidenceClips');
await document.modelContext.executeTool(search, { player: 'Himass', limit: 2 });

const support = tools.find(tool => tool.name === 'sendSupportMessage');
document.modelContext.executeTool(support, {
  roomId: 'appeal',
  message: 'Tin hỗ trợ cần người dùng xác nhận.'
}).then(console.log);
// The promise waits for the visible human dialog. Select the matching room first.
```

Capture submission evidence yourself as requested:

1. Show native search output and read-only metadata, plus human player/map filtering.
2. Invoke the support tool, show exact room/message preview, reject it and show zero message POSTs in Network. Repeat and approve; show one POST, one stored document and delivery to the second tab.
3. Preserve DevTools Network WS logs while sending 20+ messages; show one active connection per tab. Change rooms/logout and show teardown.
4. Show /llms.txt, the mobile approval dialog, keyboard focus and the passing Lighthouse Accessibility category.
5. Show the incremental task decomposition/Git log and explain Change Stream recovery/verified sender identity. Hide local credentials.

No evidence PDF is generated. Submission screenshot items are marked as delegated to the user, not as agent-produced captures. Exercise 3 contributes **26 commits**: the initial plan, 13 Exercise 3.1 commits (including approved telemetry reuse) and 12 Exercise 3.2 commits. Each completed task was updated and pushed at its own step. At the end of Exercise 3, the repository contained 102 commits.

### Exercise 1 desktop portrait follow-up

Desktop reels now bind their width to the viewport-based frame height at **9:16**, so shorter laptop screens keep a phone-shaped video instead of a wide card. Frame height is clamped to 570–854px for usable controls; very short desktop windows can scroll the page. Mobile remains full-width with available viewport height below the header. Snap/cover and visible-only playback remain intact. Six desktop/mobile viewport checks, minimum control sizes, axe, lint and production build passed after the adjustment.


### Exercise 1 user-video replacement verification

- Original MOV files: 94.6s H.264 576×1026; 52.3s HEVC 576×1024; 68.266667s H.264 576×1012. All three are 30fps with AAC audio. Original hashes remain unchanged.
- Processed videos decode as 1800 / 1569 / 1800 frames, with 60 / 52.3 / 60 seconds of video. Each is portrait 576×1024 H.264/AAC with fast-start metadata.
- Local database migration retained the three stable IDs and existing endorsements. Integration tests verify repeated activation also preserves counters and unrelated records.
- **43 tests in 19 files**, strict lint and production build passed. Actual Chrome loaded all three videos, verified duration/dimensions, played only the visible reel, sought to second 40 and back, and returned HTTP 206 for byte ranges. No page/media errors; 390/320px axe checks and screenshots passed.
- The previous esports names, map labels and fabricated measurements are not attached to the new general clips. Credit/author names remain unspecified rather than guessed; visible watermarks are preserved.
