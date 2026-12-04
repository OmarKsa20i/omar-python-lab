// Prints Markdown tables of the user-provided questions (used to build docs/research/QUESTION_INVENTORY.md).
// Run: npx tsx scripts/question-inventory.ts
import { userProvidedQuestions } from '../src/data/questions';
console.log('| # | Site id | Original numbering | Topic | Type | Answer key (original) | Choices | Status |');
console.log('|---|---|---|---|---|---|---|---|');
userProvidedQuestions.forEach((q, i) => {
  console.log(`| ${i + 1} | \`${q.id}\` | ${q.originalId} | ${q.topic} | ${q.type} | ${q.answer} | ${q.choices.length} | ${q.verification} |`);
});
console.log('\n### Review notes (kept separate from the original text)\n');
for (const q of userProvidedQuestions) for (const n of q.notes ?? []) console.log(`- \`${q.id}\` (${q.originalId}): ${n.en}`);
