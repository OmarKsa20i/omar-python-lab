import { describe, expect, it } from 'vitest';
import { allQuestions, userProvidedQuestions } from '../src/data/questions';
import { lessons } from '../src/data/lessons';
import { validateContent } from '../src/data/validate';
import { methodDemos } from '../src/data/methodDemos';

describe('content validation', () => {
  it('has no validation errors or warnings', () => {
    const issues = validateContent(allQuestions, lessons);
    expect(issues).toEqual([]);
  });

  it('keeps all 65 user-provided questions with their source structure', () => {
    expect(userProvidedQuestions).toHaveLength(65);
    const count = (prefix: string) => userProvidedQuestions.filter((q) => q.id.startsWith(prefix)).length;
    expect(count('uq-mcq')).toBe(20); // Python MCQ Review
    expect(count('uq-lsd')).toBe(10);
    expect(count('uq-cond')).toBe(10);
    expect(count('uq-loop')).toBe(8);
    expect(count('uq-func')).toBe(9);
    expect(count('uq-oop')).toBe(8);
    for (const q of userProvidedQuestions) expect(q.source).toBe('USER_PROVIDED_COURSE_QUESTION');
  });

  it('never labels anything as official KAUST material', () => {
    const text = JSON.stringify(allQuestions);
    expect(text).not.toMatch(/official kaust/i);
  });

  it('validator catches broken data', () => {
    const q = { ...allQuestions[0], id: allQuestions[1].id, answer: 'Z', topic: 'nope', explanation: { en: '', ar: '' } };
    const issues = validateContent([allQuestions[1], q], []);
    const msgs = issues.map((i) => i.message);
    expect(msgs).toContain('duplicate question id');
    expect(msgs).toContain('answer "Z" is not one of the choices');
    expect(msgs).toContain('unknown topic "nope"');
    expect(msgs).toContain('missing English explanation');
  });

  it('method demos are accurate about mutation', () => {
    const sort = methodDemos.find((d) => d.id === 'list-sort')!;
    expect(sort.returns).toBe('None');
    expect(sort.mutates).toBe(true);
    for (const d of methodDemos.filter((x) => x.kind === 'str')) expect(d.mutates).toBe(false);
  });
});
