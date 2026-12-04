# Content Extraction Report

## Method

1. The two .docx files were read through the Google Drive connector as plain text (read-only).
2. Each question was copied into `src/data/questions/userProvided.ts` keeping:
   - the original English wording of question and choices,
   - the original choice letters and order,
   - the original answer key,
   - the original Arabic explanation (`explanation.ar`).
3. Added by this project (clearly separated, never replacing the original):
   - an Arabic translation of the question text (`text.ar`),
   - an English explanation (`explanation.en`),
   - topic / difficulty / type metadata,
   - `notes` — review notes and corrections.
4. Every question with runnable code got a `check`: the code is run with real CPython and the output (or error type and line) is compared with the answer key. See `TEST_REPORT.md`.

## Problems found in the source and how they were handled

| Problem | Where | Handling |
|---|---|---|
| Code indentation lost in the .docx text export | Quiz 2, 3, 4, 5 (19 questions) | Restored from the meaning of the question and the answer key; each such question carries a note saying so. Python checks confirm the answer key still holds with the restored code. |
| Set 2 Question 1 not in the file | MCQ Review Set 2 | Not invented. Set 2 starts at Q2. |
| Quiz 3 header says "Questions 2 to 9 only (Q1 and Q10 not sent)", but the document numbers them 1–8 | Quiz 3 | Document numbering kept (`Q1 (doc numbering)` …); a note explains the mismatch. |
| Quiz 4 Question 10 not sent | Quiz 4 | Not invented (9 questions). |
| Quiz 5 Questions 9–10 not present | Quiz 5 | Not invented (8 questions). |
| Quiz 5 Q2: option C cut off in the photo, possible missing option D | Quiz 5 | Kept as-is with 3 choices; marked `incomplete`; the answer (B) does not depend on the missing text. |
| Quiz 3 Q5 is an infinite loop by design | Quiz 3 | Not executed automatically; reviewed manually. |
| Quiz 4 Q7 answer depends on where `return` sits | Quiz 4 | Restored with `return` inside the loop (the only reading consistent with the key "A: 1"); note added. |

## Answer-key review

No answer key was changed. Statements that are true but easy to misread got a separate review note (count vs index on a missing value, `sort()` returning `None`, `int("3.5")` raising `ValueError`, deleting a notebook cell does not delete its variables, Colab GPU/TPU availability, `__str__` that prints instead of returning, instantiating an abstract class).

## Counts

- Course questions extracted: **65** (20 MCQ review + 45 quiz).
- Original questions written for the site: **102** (82 practice, 14 challenge, 6 supplementary).
- Total: **167** questions, every one of the 23 topics covered.
