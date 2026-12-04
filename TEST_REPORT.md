# Test Report

Date: 2026-12-04 · Machine: Windows 11, Node 24, Python 3.14.6 (pandas 3.0.5), Chromium-based browser pane.
Only what is listed here was actually run.

## Automated (`npm run verify`)

| Check | Command | Result |
|---|---|---|
| TypeScript | `npm run typecheck` | 0 errors |
| Content validation | `npm run validate` | 0 errors, 0 warnings (167 questions, 29 lessons, 23 topics) |
| Engine unit tests (assessment, progress, content) | `npm test` | **27/27 passed** |
| Tracer tests in CPython | `npm run test:tracer` | **16/16 passed** |
| All site Python run with real CPython | `npm run check:python` | **293/293 passed** |
| Production build | `npm run build` | OK |

The 293 Python checks cover:

- question answer keys (output, error type and error line),
- lesson examples and their printed outputs,
- exercise solutions (must pass) and starters (must fail),
- method demos,
- Lab examples,
- pandas data operations compared with the JS table logic.

The checker was also confirmed to **fail** when an expected output is wrong.

## Browser QA (dev server, plus the production build served locally)

| Area | What was done | Result |
|---|---|---|
| Pyodide in Web Worker | Lab → Visualize | Loads; 8-step trace of the aliasing example |
| Trace correctness | Stepped through `a`, `b = a`, `c = a.copy()`, `b.append(4)` | `a` and `b` → same object `#1` (marked "changed"), `c` → `#2` |
| Timeout | `while True: pass` with 3 s limit | Stopped after ~3.4 s, worker restarted, next run printed `alive` |
| Errors | `x + 'a'` | `TypeError`, line 2, correct message |
| `input()` | stdin "Omar" | `name? Omar` / `hi Omar` |
| pandas | `import pandas` in the Lab | Package loaded, correct result |
| Lesson page | Lists lesson | Sections, verified outputs, method explorer render |
| No answer leak | Knowledge check, practice (5 questions) | No feedback or answer in the DOM before submit; feedback after |
| Progress saved | Lesson check, practice, mock, exercise | Saved to `opl.progress.v1`; survives language switch |
| Exercise | Classes lesson | Starter fails (`AttributeError`); solution passes; recorded |
| Mock exam | 10 questions in Arabic: answer 9, mark 1, review screen, submit | Score, per-topic and per-difficulty analysis, weak topics, answer review, history saved |
| Review mistakes | After practice | Open mistakes listed with last wrong answer; retry button |
| Progress page | After activity | Stats, recommendations, activity, topic table |
| Arabic / RTL | Language switch | `dir=rtl`, `lang=ar`, all UI translated, code stays LTR |
| Light / dark | Theme toggle | Both apply; editor syntax colors follow the theme |
| Mobile 375 px | All 13 routes × EN and AR | No page overflow, no JS errors; mobile menu opens |
| Production build | `vite preview` of `dist/` → Lab → Visualize | Pyodide loads, trace runs |

## Bugs found during QA and fixed

1. **Editor numbers were invisible in dark mode.** CodeMirror's default light colors were used. The editor now uses the site's theme-aware token colors.
2. **The first trace step said "line 0".** This was the module-entry event. It is no longer recorded.
3. **Short "mixed" practice sets and mock exams were almost all easy questions.** The first pick in every topic was always an easy question. The starting difficulty now rotates from topic to topic, and a unit test covers this.
4. **One English word in the Arabic home page**, in the question-bank count. It is now translated.
5. **The Arabic note said the objects panel is "on the right".** In RTL that panel is on the left, so the note now names the panel instead of a side, in both languages.
6. **The mock-exam activity read "Mock exam · Mock exam".** It now shows the label once.

## Not tested

- Real screen readers. Basic semantics were checked through the accessibility tree: labels, roles, the skip link and `aria-current`.
- Safari and Firefox. Only a Chromium-based browser was used.
- A real public deployment. Nothing was deployed.
- Offline use. Pyodide needs the jsDelivr CDN on first load.
