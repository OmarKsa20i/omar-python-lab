// Shapes produced by src/lab/tracer.py (keep in sync).
export type Enc = { p: string; t: string } | { r: number };

export interface HeapObject {
  type: string; // list | tuple | set | frozenset | dict | function | method | class | instance
  items?: Enc[];
  entries?: [Enc, Enc][];
  len?: number;
  name?: string;
  params?: string[];
  cls?: string;
  bases?: string[];
  attrs?: [string, Enc][];
}

export interface FrameSnap {
  name: string;
  line: number;
  vars: [string, Enc][];
}

export interface Step {
  event: 'line' | 'call' | 'return' | 'exception';
  line: number;
  func: string;
  stack: FrameSnap[];
  heap: Record<string, HeapObject>;
  out: number; // length of stdout at this step
  ret?: Enc;
  exc?: { type: string; msg: string };
}

export interface RunError {
  type: string;
  msg: string;
  line: number | null;
  frames: { line: number; func: string }[];
}

export interface RunResult {
  mode: string;
  steps: Step[];
  stdout: string;
  error: RunError | null;
  truncated: boolean;
  traceAvailable: boolean;
  note: null | 'unsupported-construct' | 'trace-encoding-failed' | 'timeout' | 'package-load-failed';
  timedOut?: boolean;
}
