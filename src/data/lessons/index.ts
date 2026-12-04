import type { Lesson } from '../types';
export const lessons: Lesson[] = [];
export const lessonById = (id: string) => lessons.find((l) => l.id === id);
