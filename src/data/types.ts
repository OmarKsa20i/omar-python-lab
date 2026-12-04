// Content model. All learning content is plain data, separate from the UI.
// Validated by scripts/validate-content.ts and tests/content.test.ts.

export type Lang = 'en' | 'ar';
/** Bilingual text. Python code is never placed here; it goes in `code` fields and is always LTR. */
export interface Bi {
  en: string;
  ar: string;
}

export type Difficulty = 'easy' | 'medium' | 'hard';
export type QuestionType = 'mcq' | 'predict-output' | 'find-error' | 'debugging' | 'code-understanding';
export type QuestionSource =
  | 'USER_PROVIDED_COURSE_QUESTION'
  | 'ORIGINAL_PRACTICE'
  | 'CHALLENGE'
  | 'SUPPLEMENTARY';
/**
 * verified-python: the question's code was executed by scripts/check_python.py and the answer key matched.
 * verified-manual: no runnable code; the answer was reviewed by reasoning.
 * incomplete: the source is missing parts (e.g. a cut-off choice). Shown with a notice.
 */
export type VerificationStatus = 'verified-python' | 'verified-manual' | 'incomplete';

export type ModuleId = 'm1' | 'm2' | 'm3' | 'm4' | 'm5';

export interface Topic {
  id: string;
  moduleId: ModuleId;
  title: Bi;
}

export interface Choice {
  id: string; // 'A' | 'B' | 'C' | 'D'
  text: string; // original wording (English, may contain code)
  textAr?: string; // optional Arabic rendering for prose choices
}

/** Real-Python check used by scripts/check_python.py. */
export interface PythonCheck {
  /** Exact expected stdout (trailing whitespace trimmed). */
  stdout?: string;
  /** Expected exception class name, e.g. 'ValueError'. */
  error?: string;
  /** Line number where the expected exception must be raised (1-based, in the code that is run). */
  errorLine?: number;
  /** Extra code appended before running (e.g. a probe line). */
  append?: string;
  /** Run this code instead of the question's code (used when the question has no runnable code). */
  code?: string;
}

export interface Question {
  id: string;
  originalId?: string; // e.g. "Set 2 / Q5" — preserved numbering from the source document
  topic: string; // Topic.id
  subtopic?: string;
  difficulty: Difficulty;
  type: QuestionType;
  text: Bi; // text.en is the original wording for user-provided questions
  code?: string;
  choices: Choice[];
  answer: string; // Choice.id
  explanation: Bi;
  objective: Bi;
  source: QuestionSource;
  sourceRef?: string;
  verification: VerificationStatus;
  /** Review notes. Originals are never overwritten; corrections live here. */
  notes?: Bi[];
  check?: PythonCheck;
}

export interface LessonSection {
  heading: Bi;
  body: Bi; // paragraphs separated by blank lines; `inline code` supported
  code?: string;
  output?: string; // expected stdout — verified with real Python
  error?: string; // expected exception class — verified with real Python
  /** false when the code cannot run standalone (e.g. Colab shell commands) */
  runnable?: boolean;
  /** Embedded interactive visual. */
  visual?: VisualId;
}

export type VisualId =
  | 'list-methods'
  | 'str-methods'
  | 'dict-methods'
  | 'references'
  | 'data-ops'
  | 'call-stack'
  | 'class-object'
  | 'charts';

export interface Mistake {
  text: Bi;
  code?: string;
}

export interface Exercise {
  id: string;
  prompt: Bi;
  starter: string;
  /** Python test code run after the student's code; uses assert. */
  tests: string;
  solution: string;
  hint?: Bi;
}

export interface Lesson {
  id: string;
  moduleId: ModuleId;
  title: Bi;
  minutes: number;
  topics: string[]; // Topic ids
  intro: Bi;
  objectives: Bi[];
  sections: LessonSection[];
  mistakes: Mistake[];
  checks: string[]; // Question ids for the knowledge check
  summary: Bi[];
  related: string[]; // Lesson ids
  exercise?: Exercise;
}

export interface Module {
  id: ModuleId;
  number: number;
  title: Bi;
  description: Bi;
}
