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

Frontend integration and final browser verification are recorded in the Exercise 1.1 section when complete.

## Verification results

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

## Git history

The history contains an initial planning commit, 12 incremental Exercise 0.1 commits (`ex0.1`), and 12 incremental Exercise 0.2 commits (`ex0.2`). Every implementation task updates its task decomposition before commit and is pushed to the shared GitHub repository. Review the actual history with `git log --oneline`; neither the ignored Lab04 reference nor dependencies/build outputs are published.
