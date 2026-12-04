// Content validation used by scripts/validate-content.ts and tests/content.test.ts.
import type { Bi, Lesson, Question } from './types';
import { modules, topics } from './modules';

export interface ValidationIssue {
  level: 'error' | 'warning';
  where: string;
  message: string;
}

const hasArabic = (s: string) => /[؀-ۿ]/.test(s);

function checkBi(issues: ValidationIssue[], where: string, field: string, v: Bi | undefined) {
  if (!v || !v.en?.trim()) issues.push({ level: 'error', where, message: `missing English ${field}` });
  if (!v || !v.ar?.trim()) issues.push({ level: 'error', where, message: `missing Arabic ${field}` });
  else if (v.ar.length > 24 && !hasArabic(v.ar)) issues.push({ level: 'warning', where, message: `Arabic ${field} contains no Arabic letters` });
}

const norm = (s: string) => s.toLowerCase().replace(/\s+/g, ' ').trim();

export function validateContent(questions: Question[], lessons: Lesson[]): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const topicIds = new Set(topics.map((t) => t.id));
  const moduleIds = new Set(modules.map((m) => m.id));

  for (const t of topics) {
    if (!moduleIds.has(t.moduleId)) issues.push({ level: 'error', where: `topic:${t.id}`, message: `unknown module ${t.moduleId}` });
  }

  // ── questions ──
  const qIds = new Set<string>();
  const seenText = new Map<string, string>();
  for (const q of questions) {
    const where = `question:${q.id}`;
    if (qIds.has(q.id)) issues.push({ level: 'error', where, message: 'duplicate question id' });
    qIds.add(q.id);
    if (!topicIds.has(q.topic)) issues.push({ level: 'error', where, message: `unknown topic "${q.topic}"` });
    checkBi(issues, where, 'text', q.text);
    checkBi(issues, where, 'explanation', q.explanation);
    checkBi(issues, where, 'objective', q.objective);
    if (q.choices.length < 2) issues.push({ level: 'error', where, message: 'fewer than 2 choices' });
    const choiceIds = q.choices.map((c) => c.id);
    if (new Set(choiceIds).size !== choiceIds.length) issues.push({ level: 'error', where, message: 'duplicate choice ids' });
    if (!choiceIds.includes(q.answer)) issues.push({ level: 'error', where, message: `answer "${q.answer}" is not one of the choices` });
    // case-sensitive on purpose: Print(...) vs print(...) are different answers
    const choiceTexts = q.choices.map((c) => c.text.replace(/\s+/g, ' ').trim());
    if (new Set(choiceTexts).size !== choiceTexts.length) issues.push({ level: 'error', where, message: 'two choices have the same text' });
    if (q.choices.length < 4 && q.verification !== 'incomplete') issues.push({ level: 'warning', where, message: 'fewer than 4 choices but not marked incomplete' });
    if (q.source === 'USER_PROVIDED_COURSE_QUESTION' && (!q.originalId || !q.sourceRef)) {
      issues.push({ level: 'error', where, message: 'user-provided question must keep originalId and sourceRef' });
    }
    if (q.verification === 'verified-python' && !q.check) issues.push({ level: 'error', where, message: 'marked verified-python but has no check' });
    if (q.code && !q.check && q.verification !== 'verified-manual') issues.push({ level: 'warning', where, message: 'has code but no Python check' });
    // duplicate question detection (same text + same code)
    const key = norm(q.text.en) + '|' + norm(q.code ?? '');
    if (seenText.has(key)) issues.push({ level: 'warning', where, message: `looks like a duplicate of ${seenText.get(key)}` });
    else seenText.set(key, q.id);
    for (const n of q.notes ?? []) checkBi(issues, where, 'note', n);
  }

  // ── lessons ──
  const lIds = new Set<string>();
  for (const l of lessons) {
    if (lIds.has(l.id)) issues.push({ level: 'error', where: `lesson:${l.id}`, message: 'duplicate lesson id' });
    lIds.add(l.id);
  }
  const exIds = new Set<string>();
  for (const l of lessons) {
    const where = `lesson:${l.id}`;
    if (!moduleIds.has(l.moduleId)) issues.push({ level: 'error', where, message: `unknown module ${l.moduleId}` });
    for (const t of l.topics) if (!topicIds.has(t)) issues.push({ level: 'error', where, message: `unknown topic "${t}"` });
    checkBi(issues, where, 'title', l.title);
    checkBi(issues, where, 'intro', l.intro);
    if (l.objectives.length === 0) issues.push({ level: 'error', where, message: 'no objectives' });
    l.objectives.forEach((o, i) => checkBi(issues, where, `objective ${i + 1}`, o));
    if (l.sections.length === 0) issues.push({ level: 'error', where, message: 'no sections' });
    l.sections.forEach((s, i) => {
      checkBi(issues, where, `section ${i + 1} heading`, s.heading);
      checkBi(issues, where, `section ${i + 1} body`, s.body);
      if (s.code && s.runnable !== false && s.output === undefined && !s.error) {
        issues.push({ level: 'error', where, message: `section ${i + 1} has runnable code but no expected output` });
      }
    });
    l.mistakes.forEach((m, i) => checkBi(issues, where, `mistake ${i + 1}`, m.text));
    l.summary.forEach((s, i) => checkBi(issues, where, `summary ${i + 1}`, s));
    if (l.checks.length === 0) issues.push({ level: 'error', where, message: 'no knowledge-check questions' });
    for (const qid of l.checks) if (!qIds.has(qid)) issues.push({ level: 'error', where, message: `knowledge check references unknown question "${qid}"` });
    for (const rid of l.related) if (!lIds.has(rid)) issues.push({ level: 'error', where, message: `related lesson "${rid}" does not exist` });
    if (l.exercise) {
      if (exIds.has(l.exercise.id)) issues.push({ level: 'error', where, message: `duplicate exercise id ${l.exercise.id}` });
      exIds.add(l.exercise.id);
      checkBi(issues, where, 'exercise prompt', l.exercise.prompt);
      if (!l.exercise.tests.includes('assert')) issues.push({ level: 'error', where, message: 'exercise tests contain no assert' });
    }
  }
  for (const m of modules) {
    if (!lessons.some((l) => l.moduleId === m.id)) issues.push({ level: 'error', where: `module:${m.id}`, message: 'module has no lessons' });
  }
  for (const t of topics) {
    if (!questions.some((q) => q.topic === t.id)) issues.push({ level: 'warning', where: `topic:${t.id}`, message: 'topic has no questions' });
  }
  return issues;
}
