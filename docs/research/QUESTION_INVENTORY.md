# Question Inventory — user-provided course questions

All 65 questions are stored with source `USER_PROVIDED_COURSE_QUESTION`. They come from files the user provided; the site does **not** call them official KAUST questions.

Source files (Google Drive, folder `كاوست/بايثون اسئله`):

- **MCQ Review** = `Python_Questions_and_Answers.docx` — Set 1 Q1–10, Set 2 Q2–10 (Q1 not in the file), Set 3 Q1.
- **Quiz 1–5** = `Python_Quizzes_Answers.docx`:
  - Quiz 1 (lists, sets, dicts) Q1–10
  - Quiz 2 (conditionals) Q1–10
  - Quiz 3 (loops): 8 questions; the header says originals 2–9, the document numbers them 1–8
  - Quiz 4 (functions) Q1–9 (Q10 not sent)
  - Quiz 5 (OOP) Q1–8; Q2 is incomplete

Status meanings:

- `verified-python` — the code was run with real Python and matches the answer key.
- `verified-manual` — conceptual question, reviewed by hand.
- `incomplete` — part of the source text is missing.

Regenerate this table with `npx tsx scripts/question-inventory.ts`.

## Missing from the source (not invented)

- MCQ Review Set 2 Q1
- Quiz 3 original Q1 and Q10
- Quiz 4 Q10
- Quiz 5 Q9–Q10
- Quiz 5 Q2 option C (cut off) and possibly option D

## Table

| # | Site id | Original numbering | Topic | Type | Answer key (original) | Choices | Status |
|---|---|---|---|---|---|---|---|
| 1 | `uq-mcq1-01` | MCQ Review · Set 1 · Q1 | intro | mcq | C | 4 | verified-manual |
| 2 | `uq-mcq1-02` | MCQ Review · Set 1 · Q2 | intro | find-error | D | 4 | verified-python |
| 3 | `uq-mcq1-03` | MCQ Review · Set 1 · Q3 | intro | mcq | D | 4 | verified-manual |
| 4 | `uq-mcq1-04` | MCQ Review · Set 1 · Q4 | intro | mcq | D | 4 | verified-manual |
| 5 | `uq-mcq1-05` | MCQ Review · Set 1 · Q5 | intro | mcq | D | 4 | verified-manual |
| 6 | `uq-mcq1-06` | MCQ Review · Set 1 · Q6 | intro | mcq | B | 4 | verified-manual |
| 7 | `uq-mcq1-07` | MCQ Review · Set 1 · Q7 | intro | mcq | D | 4 | verified-manual |
| 8 | `uq-mcq1-08` | MCQ Review · Set 1 · Q8 | intro | mcq | D | 4 | verified-manual |
| 9 | `uq-mcq1-09` | MCQ Review · Set 1 · Q9 | intro | mcq | A | 4 | verified-manual |
| 10 | `uq-mcq1-10` | MCQ Review · Set 1 · Q10 | intro | mcq | D | 4 | verified-manual |
| 11 | `uq-mcq2-02` | MCQ Review · Set 2 · Q2 | variables | predict-output | D | 4 | verified-python |
| 12 | `uq-mcq2-03` | MCQ Review · Set 2 · Q3 | strings | mcq | C | 4 | verified-python |
| 13 | `uq-mcq2-04` | MCQ Review · Set 2 · Q4 | variables | mcq | C | 4 | verified-manual |
| 14 | `uq-mcq2-05` | MCQ Review · Set 2 · Q5 | errors | find-error | C | 4 | verified-python |
| 15 | `uq-mcq2-06` | MCQ Review · Set 2 · Q6 | variables | mcq | A | 4 | verified-python |
| 16 | `uq-mcq2-07` | MCQ Review · Set 2 · Q7 | operators | mcq | A | 4 | verified-python |
| 17 | `uq-mcq2-08` | MCQ Review · Set 2 · Q8 | strings | predict-output | A | 4 | verified-python |
| 18 | `uq-mcq2-09` | MCQ Review · Set 2 · Q9 | strings | mcq | A | 4 | verified-python |
| 19 | `uq-mcq2-10` | MCQ Review · Set 2 · Q10 | strings | mcq | A | 4 | verified-python |
| 20 | `uq-mcq3-01` | MCQ Review · Set 3 · Q1 | lists | mcq | C | 4 | verified-python |
| 21 | `uq-lsd-01` | Quiz 1 · Q1 | lists | predict-output | C | 4 | verified-python |
| 22 | `uq-lsd-02` | Quiz 1 · Q2 | lists | predict-output | C | 4 | verified-python |
| 23 | `uq-lsd-03` | Quiz 1 · Q3 | sets | mcq | A | 4 | verified-python |
| 24 | `uq-lsd-04` | Quiz 1 · Q4 | sets | predict-output | A | 4 | verified-python |
| 25 | `uq-lsd-05` | Quiz 1 · Q5 | dicts | find-error | D | 4 | verified-python |
| 26 | `uq-lsd-06` | Quiz 1 · Q6 | dicts | mcq | A | 4 | verified-python |
| 27 | `uq-lsd-07` | Quiz 1 · Q7 | dicts | predict-output | D | 4 | verified-python |
| 28 | `uq-lsd-08` | Quiz 1 · Q8 | sets | predict-output | C | 4 | verified-python |
| 29 | `uq-lsd-09` | Quiz 1 · Q9 | lists | predict-output | C | 4 | verified-python |
| 30 | `uq-lsd-10` | Quiz 1 · Q10 | lists | predict-output | A | 4 | verified-python |
| 31 | `uq-cond-01` | Quiz 2 · Q1 | conditionals | predict-output | B | 4 | verified-python |
| 32 | `uq-cond-02` | Quiz 2 · Q2 | conditionals | mcq | A | 4 | verified-manual |
| 33 | `uq-cond-03` | Quiz 2 · Q3 | conditionals | find-error | B | 4 | verified-python |
| 34 | `uq-cond-04` | Quiz 2 · Q4 | conditionals | mcq | D | 4 | verified-python |
| 35 | `uq-cond-05` | Quiz 2 · Q5 | conditionals | predict-output | B | 4 | verified-python |
| 36 | `uq-cond-06` | Quiz 2 · Q6 | conditionals | mcq | B | 4 | verified-manual |
| 37 | `uq-cond-07` | Quiz 2 · Q7 | conditionals | predict-output | B | 4 | verified-python |
| 38 | `uq-cond-08` | Quiz 2 · Q8 | conditionals | predict-output | D | 4 | verified-python |
| 39 | `uq-cond-09` | Quiz 2 · Q9 | conditionals | mcq | B | 4 | verified-python |
| 40 | `uq-cond-10` | Quiz 2 · Q10 | conditionals | predict-output | B | 4 | verified-python |
| 41 | `uq-loop-01` | Quiz 3 · Q1 (doc numbering) | loops | mcq | C | 4 | verified-python |
| 42 | `uq-loop-02` | Quiz 3 · Q2 (doc numbering) | loops | predict-output | B | 4 | verified-python |
| 43 | `uq-loop-03` | Quiz 3 · Q3 (doc numbering) | loops | predict-output | A | 4 | verified-python |
| 44 | `uq-loop-04` | Quiz 3 · Q4 (doc numbering) | loops | mcq | A | 4 | verified-python |
| 45 | `uq-loop-05` | Quiz 3 · Q5 (doc numbering) | loops | debugging | D | 4 | verified-manual |
| 46 | `uq-loop-06` | Quiz 3 · Q6 (doc numbering) | loops | predict-output | C | 4 | verified-python |
| 47 | `uq-loop-07` | Quiz 3 · Q7 (doc numbering) | loops | code-understanding | A | 4 | verified-python |
| 48 | `uq-loop-08` | Quiz 3 · Q8 (doc numbering) | loops | mcq | C | 4 | verified-manual |
| 49 | `uq-func-01` | Quiz 4 · Q1 | functions | predict-output | C | 4 | verified-python |
| 50 | `uq-func-02` | Quiz 4 · Q2 | functions | predict-output | D | 4 | verified-python |
| 51 | `uq-func-03` | Quiz 4 · Q3 | scope | predict-output | D | 4 | verified-python |
| 52 | `uq-func-04` | Quiz 4 · Q4 | functions | mcq | B | 4 | verified-python |
| 53 | `uq-func-05` | Quiz 4 · Q5 | scope | mcq | D | 4 | verified-manual |
| 54 | `uq-func-06` | Quiz 4 · Q6 | functions | mcq | C | 4 | verified-manual |
| 55 | `uq-func-07` | Quiz 4 · Q7 | functions | debugging | A | 4 | verified-python |
| 56 | `uq-func-08` | Quiz 4 · Q8 | functions | predict-output | D | 4 | verified-python |
| 57 | `uq-func-09` | Quiz 4 · Q9 | functions | predict-output | B | 4 | verified-python |
| 58 | `uq-oop-01` | Quiz 5 · Q1 | encapsulation | find-error | B | 4 | verified-python |
| 59 | `uq-oop-02` | Quiz 5 · Q2 | encapsulation | find-error | B | 3 | incomplete |
| 60 | `uq-oop-03` | Quiz 5 · Q3 | builtins | predict-output | D | 4 | verified-python |
| 61 | `uq-oop-04` | Quiz 5 · Q4 | inheritance | mcq | D | 4 | verified-manual |
| 62 | `uq-oop-05` | Quiz 5 · Q5 | special-methods | predict-output | C | 4 | verified-python |
| 63 | `uq-oop-06` | Quiz 5 · Q6 | special-methods | predict-output | B | 4 | verified-python |
| 64 | `uq-oop-07` | Quiz 5 · Q7 | polymorphism | mcq | C | 4 | verified-python |
| 65 | `uq-oop-08` | Quiz 5 · Q8 | classes | mcq | A | 4 | verified-manual |

### Review notes (kept separate from the original text)

- `uq-mcq1-03` (MCQ Review · Set 1 · Q3): Review note: deleting a notebook cell does not remove its variables from the kernel. Restart the runtime to clear them.
- `uq-mcq1-10` (MCQ Review · Set 1 · Q10): Review note: free GPU/TPU access on Colab is limited and depends on availability; it is not guaranteed.
- `uq-mcq2-05` (MCQ Review · Set 2 · Q5): Review note: int("3.5") raises ValueError. In the source the traceback was shown as text; here it is shown as comments under the code.
- `uq-lsd-01` (Quiz 1 · Q1): Review note: list.count(7) is 0 if 7 is absent; list.index(7) raises ValueError if absent.
- `uq-lsd-10` (Quiz 1 · Q10): Review note: list.sort() returns None.
- `uq-cond-01` (Quiz 2 · Q1): Indentation in this code was lost in the source .docx export and was restored here from the question’s meaning.
- `uq-cond-03` (Quiz 2 · Q3): Indentation in this code was lost in the source .docx export and was restored here from the question’s meaning.
- `uq-cond-05` (Quiz 2 · Q5): Indentation in this code was lost in the source .docx export and was restored here from the question’s meaning.
- `uq-cond-07` (Quiz 2 · Q7): Indentation in this code was lost in the source .docx export and was restored here from the question’s meaning.
- `uq-cond-08` (Quiz 2 · Q8): Indentation in this code was lost in the source .docx export and was restored here from the question’s meaning.
- `uq-cond-10` (Quiz 2 · Q10): Indentation in this code was lost in the source .docx export and was restored here from the question’s meaning.
- `uq-loop-01` (Quiz 3 · Q1 (doc numbering)): The source header says this quiz contains original questions 2–9 (Q1 and Q10 not sent), but the document numbers them 1–8. Document numbering is kept.
- `uq-loop-02` (Quiz 3 · Q2 (doc numbering)): Indentation in this code was lost in the source .docx export and was restored here from the question’s meaning.
- `uq-loop-05` (Quiz 3 · Q5 (doc numbering)): Indentation in this code was lost in the source .docx export and was restored here from the question’s meaning.
- `uq-loop-05` (Quiz 3 · Q5 (doc numbering)): Not executed automatically because it is an infinite loop by design.
- `uq-loop-06` (Quiz 3 · Q6 (doc numbering)): Indentation in this code was lost in the source .docx export and was restored here from the question’s meaning.
- `uq-loop-07` (Quiz 3 · Q7 (doc numbering)): Indentation in this code was lost in the source .docx export and was restored here from the question’s meaning.
- `uq-func-01` (Quiz 4 · Q1): Indentation in this code was lost in the source .docx export and was restored here from the question’s meaning.
- `uq-func-02` (Quiz 4 · Q2): Indentation in this code was lost in the source .docx export and was restored here from the question’s meaning.
- `uq-func-03` (Quiz 4 · Q3): Indentation in this code was lost in the source .docx export and was restored here from the question’s meaning.
- `uq-func-07` (Quiz 4 · Q7): Indentation in this code was lost in the source .docx export and was restored here from the question’s meaning.
- `uq-func-07` (Quiz 4 · Q7): The answer key (A: 1) requires return to be indented inside the for loop, which is how it is restored here.
- `uq-func-09` (Quiz 4 · Q9): Indentation in this code was lost in the source .docx export and was restored here from the question’s meaning.
- `uq-oop-01` (Quiz 5 · Q1): Indentation in this code was lost in the source .docx export and was restored here from the question’s meaning.
- `uq-oop-02` (Quiz 5 · Q2): Indentation in this code was lost in the source .docx export and was restored here from the question’s meaning.
- `uq-oop-02` (Quiz 5 · Q2): Incomplete in the source: option C was cut off in the original photo and a fourth option (D) may be missing. The original text is kept as-is; the answer (B) is unaffected.
- `uq-oop-05` (Quiz 5 · Q5): Indentation in this code was lost in the source .docx export and was restored here from the question’s meaning.
- `uq-oop-05` (Quiz 5 · Q5): Review note: if __str__ prints instead of returning, the print happens first, then TypeError is raised.
- `uq-oop-06` (Quiz 5 · Q6): Indentation in this code was lost in the source .docx export and was restored here from the question’s meaning.
- `uq-oop-07` (Quiz 5 · Q7): Review note: instantiating a class that still has abstract methods raises TypeError.

## Original questions (not from the source)

| Source label | Count | Meaning |
|---|---|---|
| ORIGINAL_PRACTICE | 82 | Written for this site, by topic |
| CHALLENGE | 14 | Harder original questions |
| SUPPLEMENTARY | 6 | Extra coverage for topics with few course questions |

Each has: id, topic, subtopic, difficulty, type, EN+AR text, choices, answer, EN+AR explanation, objective, source and verification. Code questions carry a Python check (see `TEST_REPORT.md`).
