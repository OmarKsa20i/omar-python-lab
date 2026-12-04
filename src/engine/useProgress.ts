import { useSyncExternalStore } from 'react';
import { createProgressStore, PROGRESS_KEY } from './progress';

const memory: Record<string, string> = {};
const storage = (() => {
  try {
    localStorage.setItem('opl.test', '1');
    localStorage.removeItem('opl.test');
    return localStorage;
  } catch {
    // private mode / blocked storage: keep progress in memory for this visit
    return { getItem: (k: string) => memory[k] ?? null, setItem: (k: string, v: string) => void (memory[k] = v), removeItem: (k: string) => void delete memory[k] };
  }
})();

export const progressStore = createProgressStore(storage);

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === PROGRESS_KEY) progressStore.reload();
  });
}

export function useProgress() {
  return useSyncExternalStore(progressStore.subscribe, progressStore.get);
}
