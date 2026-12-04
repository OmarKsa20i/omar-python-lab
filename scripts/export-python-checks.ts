// Collects every piece of Python in the content (question checks, lesson examples,
// method demos, exercise solutions, lab examples) into .python-checks.json for scripts/check_python.py.
import { writeFileSync } from 'node:fs';
import { allQuestions } from '../src/data/questions';
import { lessons } from '../src/data/lessons';
import { methodDemos } from '../src/data/methodDemos';
import { labExamples } from '../src/data/labExamples';
import { dataOps, setupCode, students, mentors } from '../src/data/dataOps';

interface Item { id: string; code: string; stdout?: string; error?: string; errorLine?: number; mustRun?: boolean }
const items: Item[] = [];

for (const q of allQuestions) {
  if (!q.check) continue;
  const base = q.check.code ?? q.code ?? '';
  const code = q.check.append ? `${base}\n${q.check.append}` : base;
  items.push({ id: `question:${q.id}`, code, stdout: q.check.stdout, error: q.check.error, errorLine: q.check.errorLine });
}
for (const l of lessons) {
  l.sections.forEach((s, i) => {
    if (!s.code || s.runnable === false) return;
    items.push({ id: `lesson:${l.id}#${i}`, code: s.code, stdout: s.output ?? '', error: s.error });
  });
  l.mistakes.forEach((m, i) => {
    if (m.code) items.push({ id: `mistake:${l.id}#${i}`, code: m.code, mustRun: false });
  });
  if (l.exercise) {
    const e = l.exercise;
    items.push({ id: `exercise:${e.id}:solution`, code: `${e.solution}\n\n${e.tests}\nprint("ALL TESTS PASSED")`, stdout: 'ALL TESTS PASSED' });
    items.push({ id: `exercise:${e.id}:starter-fails`, code: `${e.starter}\n\n${e.tests}`, mustRun: false, error: '*' });
  }
}
for (const d of methodDemos) {
  items.push({ id: `demo:${d.id}`, code: d.verifyCode, stdout: d.verifyOutput, error: d.error });
}
for (const ex of labExamples) {
  items.push({ id: `lab-example:${ex.id}`, code: ex.code, stdout: ex.output, error: ex.error });
}
for (const op of dataOps) {
  const expected = JSON.stringify(op.run(students));
  const cmp = `
import json
expected = json.loads(r'''${expected}''')`;
  items.push({ id: `data-op:${op.id}:pandas`, code: `${setupCode}
${op.pandas}${cmp}
print(result.to_dict(orient="records") == expected)`, stdout: 'True' });
  const plainSetup = `import json
rows = json.loads(r'''${JSON.stringify(students)}''')
mentors = json.loads(r'''${JSON.stringify(mentors)}''')`;
  const plainCmp = op.id === 'group' ? '\nresult = sorted(result, key=lambda r: r["track"])' : '';
  items.push({ id: `data-op:${op.id}:plain`, code: `${plainSetup}
${op.plain}${plainCmp}${cmp}
print(result == expected)`, stdout: 'True' });
}
writeFileSync('.python-checks.json', JSON.stringify(items, null, 1));
console.log(`Exported ${items.length} Python checks to .python-checks.json`);
