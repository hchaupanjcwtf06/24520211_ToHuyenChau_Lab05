# Lab05 · 24520211 · Tô Huyền Châu

One repository contains a separate directory for each exercise. Implementation currently covers Exercise 0 only.

| Exercise | Directory | Task decomposition |
| --- | --- | --- |
| 0.1, 0.2 and Sprint 1 | [exercise 0](exercise%200/) | [TASK_DECOMPOSITION](exercise%200/TASK_DECOMPOSITION.md) |
| 1–3 | Reserved directories | Added when those exercises begin |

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
