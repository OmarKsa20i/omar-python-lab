import type { Lesson } from '../types';
import { m1Lessons } from './m1';
import { m2Lessons } from './m2';
import { m3Lessons } from './m3';
import { m4Lessons } from './m4';
import { m5Lessons } from './m5';

export const lessons: Lesson[] = [...m1Lessons, ...m2Lessons, ...m3Lessons, ...m4Lessons, ...m5Lessons];
export const lessonById = (id: string) => lessons.find((l) => l.id === id);
export const lessonsForModule = (moduleId: string) => lessons.filter((l) => l.moduleId === moduleId);
