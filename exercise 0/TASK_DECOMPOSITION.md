# Exercise 0 - Task Decomposition

## Objective

Implement pure reducer architecture, split context,
zero-effect pagination and a responsive evidence dashboard.

## Exercise 0.1

- [x] Initialize React 19 project.
- [x] Implement pure appReducer.
- [x] Separate state and dispatch contexts.
- [x] Implement theme toggle and DOM synchronization.

## Exercise 0.2

- [x] Prepare mock evidence data.
- [x] Implement EvidenceCard and EvidenceGrid.
- [x] Implement derived filtering and pagination.
- [x] Implement responsive CSS container queries.

## Sprint 1

- [x] Integrate the evidence dashboard.
- [x] Test reducer purity and pagination.
- [x] Verify ThemeToggle using real React Profiler instrumentation; DevTools recording delegated to the user.
- [x] Update documentation and delegate submission screenshot capture to the user (no evidence PDF).

## Progress Log

- Created initial task decomposition before implementation.

## Execution contract

- Scope: Exercise 0.1, Exercise 0.2 and Sprint 1 (PDF pages 7–9, 22).
- Read Lab04 as a reference only. Never edit, add, remove or commit anything inside `24520211_ToHuyenChau_Lab04/`.
- Build the new app directly in `exercise 0/`; one Git repository for all exercises.
- Keep one shared root `README.md` and `AI_FAILURE_AUDIT.md`.
- Update this file and commit each completed task; push progress throughout implementation.
- More than 10 meaningful implementation commits for each of 0.1 and 0.2.
- User captures evidence screenshots; no evidence PDF is required. Actual verification and user screenshot capture are separate statuses.
- Fixture-data choice: user approved fake data without an on-screen label. Documentation will describe the fixture provenance; no real incident dates or footage are asserted.

## Exercise 0.1 — incremental commits

- [x] A01: Initialize React 19 + Vite, lint and build commands.
- [x] A02: Define immutable initial state and action contracts.
- [x] A03: Implement pure theme and tab reducer transitions.
- [x] A04: Verify reducer determinism, immutability and invalid input behavior.
- [x] A05: Declare separate state and dispatch contexts.
- [x] A06: Implement reducer-backed AppProvider.
- [x] A07: Add guarded context hooks and provider tests.
- [x] A08: Add dispatch-only accessible ThemeToggle.
- [x] A09: Synchronize document theme in a cleanup-safe effect.
- [x] A10: Add accessible tab navigation and exercise workspace shell.
- [x] A11: Add Profiler regression coverage for dispatch isolation.
- [x] A12: Document the Lab04 → Lab05 migration and Exercise 0.1 checks.

## Exercise 0.2 — incremental commits

- [x] B01: Define approved evidence fixtures with stable document IDs.
- [x] B02: Add pure search/player/stage filtering selectors and tests.
- [x] B03: Add pure pagination selectors and boundary tests.
- [x] B04: Implement filter/page reducer actions and reset invariants.
- [x] B05: Add accessible evidence filter controls.
- [x] B06: Implement semantic EvidenceCard with stable IDs.
- [x] B07: Implement EvidenceGrid with render-derived state.
- [x] B08: Implement accessible pagination and page-size controls.
- [x] B09: Implement empty results and reset flow.
- [x] B10: Add responsive container-query layouts and 44px targets.
- [x] B11: Verify integrated filter/pagination and render isolation in a browser.
- [x] B12: Document Exercise 0.2 acceptance results and manual evidence steps.

## Final verification

- [x] Production build, strict lint and meaningful automated checks pass.
- [x] ThemeToggle does not render during page/filter changes (React Profiler).
- [x] Desktop/mobile layout, keyboard behavior and theme switching checked.
- [x] Lab04 file hashes match the read-only baseline and no Lab04 paths are tracked.
- [x] Shared README and AI audit reflect actual results and limitations.
- [x] All work committed and pushed to the specified GitHub repository.
- [x] Screenshot evidence delegated to the user (no evidence PDF).

### Final acceptance record

- 55 unit/integration tests across 17 files, strict ESLint and production build passed.
- 13 focused Chrome checks passed: 5 responsive, 3 workflow/keyboard/motion, 5 axe accessibility.
- Real React Profiler callbacks prove no ThemeToggle update during pagination, filtering and page-size changes.
- Desktop/mobile dark/light captures visually inspected during QA. Submission screenshots and the DevTools recording belong to the user.
- Read-only Lab04 comparison: 654 original files, 654 current files, zero SHA-256/path differences; no tracked Lab04 file.
- Commit sequence: one initial plan, A01–A12 (12 commits), B01–B12 (12 commits). Each completed task includes this file and is pushed.

- A01: Strict lint, entry-point test and production build passed; Lab04 excluded from tool discovery.

- A02: Initial-state tests passed: array initialization, frozen defaults and no derived lists in state.

- A03: Theme round-trip and tab-transition tests passed; unrelated state references preserved.

- A04: Deep-freeze, deterministic replay, identity and invalid-action tests passed.

- A05: Strict lint passed; distinct named contexts default to null for guarded consumers.

- A06: Provider integration test passed: dispatch updates the separate state channel.

- A07: Provider-boundary errors and dispatch identity checks passed.

- A08: Native button naming and two-way theme dispatch integration passed.

- A09: StrictMode replay, DOM updates and unmount restoration passed.

- A10: Workspace heading, navigation semantics and tab round-trip integration passed.

- A11: React Profiler callbacks show zero theme commits during sibling and parent state updates; opt-in browser console diagnostics added.

- A12: Migration references, verified checks and manual DevTools evidence steps documented; actual setup failures logged in shared audit.

- B01: Twelve immutable fixture records validated for unique IDs and valid player/stage fields; no factual event dates asserted.

- B02: Combined filters, Vietnamese accent normalization, empty queries and source immutability tests passed.

- B03: Slice bounds, partial pages, empty collections and invalid numeric input tests passed.

- B04: Filter/page reducer tests passed for reset invariants, invalid payloads and immutable replay.

- B05: Controlled inputs, pressed-button semantics and atomic page reset passed integration testing.

- B06: Accessible article naming and keyboard-native details interaction passed; card IDs come from fixture documents.

- B07: Requested-page rendering and disclosure identity after reordering passed; workspace integration remained valid.

- B08: Navigation boundaries, selected page, page-size reset and player-filter reset passed full archive integration tests.

- B09: Zero-result announcement, disabled boundaries and reset preserving page size passed integration testing.

- B10: Five Chrome checks passed at 1440/1024/390/320px and an independently resized container; desktop/mobile screenshots visually inspected.

- B11: Chrome workflow, keyboard and reduced-motion checks passed; five axe checks passed; all 55 unit/integration tests, strict lint and build passed. Fixed the observed brand-label mismatch.

- B12: Shared README and audit finalized with 55 tests, 13 focused Chrome checks, user screenshot instructions and the unchanged 654-file Lab04 boundary.
