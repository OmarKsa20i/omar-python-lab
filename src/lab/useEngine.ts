import { useSyncExternalStore } from 'react';
import { engine } from './pyClient';

export function useEngineStatus() {
  return useSyncExternalStore(engine.subscribe, engine.getStatus);
}
