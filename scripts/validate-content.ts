import { allQuestions } from '../src/data/questions';
import { lessons } from '../src/data/lessons';
import { validateContent } from '../src/data/validate';
import { topics } from '../src/data/modules';

const issues = validateContent(allQuestions, lessons);
const errors = issues.filter((i) => i.level === 'error');
const warnings = issues.filter((i) => i.level === 'warning');
for (const i of issues) console.log(`${i.level.toUpperCase()} ${i.where}: ${i.message}`);

const bySource: Record<string, number> = {};
for (const q of allQuestions) bySource[q.source] = (bySource[q.source] ?? 0) + 1;
const byTopic = topics.map((t) => `${t.id}=${allQuestions.filter((q) => q.topic === t.id).length}`).join(', ');
console.log(`\n${lessons.length} lessons, ${allQuestions.length} questions`, bySource);
console.log(`Questions per topic: ${byTopic}`);
console.log(`${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
