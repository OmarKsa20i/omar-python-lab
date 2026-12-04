# Architecture

Static single-page app: **Vite + React 19 + TypeScript + Tailwind v4**, `HashRouter` (works on any static host). No backend.

```
src/
  data/          content as data (no UI code)
    modules.ts     5 modules, 23 topics
    lessons/       29 lessons (m1..m5)
    questions/     userProvided.ts (65, original text) + original.ts (102)
    methodDemos.ts list/str/dict method demos (before / returns / after)
    labExamples.ts, dataOps.ts
    validate.ts    content validator (also used by tests)
  engine/        pure logic, unit-tested
    assessment.ts  selection (balanced / adaptive), scoring, topic stats & mastery
    progress.ts    progress reducers + localStorage store (versioned, defensive parsing)
    recommend.ts   next-step recommendations from real progress
  lab/           Visual Python Lab
    tracer.py      sys.settrace-based recorder (runs inside Pyodide)
    pyWorker.ts    Web Worker: loads Pyodide from CDN, runs tracer.run_code
    pyClient.ts    main-thread client: status, timeout → terminate + restart worker
    Editor.tsx     CodeMirror 6 with current-line / error-line marks
    TraceView.tsx  step player, frames, heap objects, reference highlighting
    visuals.tsx    method explorer, data-ops tables, charts, embedded mini traces
  i18n/          UI strings (en/ar), settings (lang, theme) provider
  components/    layout, question card, code block, exercise box, ui kit
  pages/         Home, Learn, Lesson, Lab, Practice, Review, Mock exam, Progress, About
scripts/         validate-content, export-python-checks, check_python.py, question-inventory
tests/           vitest (engine, content), test_tracer.py (CPython)
```

## Key decisions

- **Content is verified, not trusted.** `scripts/export-python-checks.ts` collects every piece of Python in the site (question checks, lesson examples and their printed outputs, exercise solutions, starters that must fail, method demos, lab examples, pandas data operations compared with the JS table logic). `check_python.py` runs each in its own CPython process and compares stdout / error type / error line.
- **Traces are real.** The Lab never builds steps by hand: `tracer.py` records line/call/return/exception events of the learner's code (`<student>` frames only), with variables and every object reachable from them (ids `#n` so aliasing is visible). Limits: 800 steps (program still finishes, output complete), timeout 8 s (30 s when pandas loads). Threads/async are reported as not traceable and run normally.
- **No answer leak.** The question card renders the explanation and correct answer only after submit; mock exam shows nothing until the exam is submitted.
- **Progress vs settings.** Separate localStorage keys (`opl.progress.v1`, `opl.settings.v1`), so changing language/theme never touches progress. Lesson Completed (manual), Topic Practiced (≥1 attempt) and Topic Mastered (configurable: min attempts, min recent accuracy, window, no open mistakes) are separate.
- **Bilingual.** `dir`/`lang` set on `<html>`; layout uses logical CSS (`ms-`, `ps-`, `start`). Code, output and identifiers are always LTR and never translated.

## Adding a module (e.g. Math for AI)
Add it to `modules.ts` with its topics, add `src/data/lessons/m6.ts` and export it from `lessons/index.ts`, add questions with the new topic ids, then `npm run verify`.
