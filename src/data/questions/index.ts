import type { Question } from '../types';
import { userProvidedQuestions } from './userProvided';
import { originalQuestions } from './original';

export const allQuestions: Question[] = [...userProvidedQuestions, ...originalQuestions];
export const questionById = new Map(allQuestions.map((q) => [q.id, q]));
export { userProvidedQuestions, originalQuestions };
