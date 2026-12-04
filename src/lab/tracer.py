"""Omar Python Lab — execution tracer.

Runs student code and, in trace mode, records REAL execution steps with sys.settrace:
current line, call stack (frames + local variables), the objects those variables refer to,
return values, printed output and exceptions. Nothing is simulated.

Used inside Pyodide (browser, Web Worker) and tested with CPython (tests/test_tracer.py).
Entry point: run_code(src, mode="run"|"trace", stdin="") -> JSON string.
"""
import builtins
import io
import json
import sys
import types

STUDENT_FILE = "<student>"
MAX_STEPS = 800
MAX_ITEMS = 40
MAX_OBJECTS = 150
MAX_STR = 120
_PRIMITIVES = (int, float, complex, bool, type(None))
_CONTAINERS = (list, tuple, set, frozenset, dict)


class _StepLimit(Exception):
    pass


def _short(s, n=MAX_STR):
    return s if len(s) <= n else s[: n - 1] + "…"


class _Tracer:
    def __init__(self, out, max_steps):
        self.out = out
        self.max_steps = max_steps
        self.steps = []
        self.labels = {}  # id(obj) -> label
        self.keep = []  # keep objects alive so ids are not reused
        self.truncated = False
        self.module_globals = None
        self.hidden = set()

    # ── value encoding ──
    def label(self, obj):
        key = id(obj)
        if key not in self.labels:
            self.labels[key] = len(self.labels) + 1
            self.keep.append(obj)
        return self.labels[key]

    def is_student_class(self, cls):
        return isinstance(cls, type) and getattr(cls, "__module__", None) == "__main__"

    def enc(self, v):
        if isinstance(v, _PRIMITIVES):
            return {"p": repr(v), "t": type(v).__name__}
        if isinstance(v, str):
            return {"p": _short(repr(v)), "t": "str"}
        if isinstance(v, _CONTAINERS) or isinstance(v, (types.FunctionType, types.MethodType)) or self.is_student_class(v) or self.is_student_class(type(v)):
            return {"r": self.label(v)}
        if isinstance(v, types.ModuleType):
            return {"p": "<module " + v.__name__ + ">", "t": "module"}
        if isinstance(v, type):
            return {"p": "<class " + v.__name__ + ">", "t": "type"}
        try:
            text = repr(v)
        except Exception:
            text = "<" + type(v).__name__ + ">"
        return {"p": _short(text, 300), "t": type(v).__name__}

    def describe(self, obj):
        t = type(obj)
        if isinstance(obj, dict):
            items = list(obj.items())
            return {"type": "dict", "entries": [[self.enc(k), self.enc(v)] for k, v in items[:MAX_ITEMS]], "len": len(items)}
        if isinstance(obj, (list, tuple)):
            return {"type": t.__name__, "items": [self.enc(x) for x in obj[:MAX_ITEMS]], "len": len(obj)}
        if isinstance(obj, (set, frozenset)):
            items = list(obj)
            try:
                items.sort()
            except TypeError:
                pass
            return {"type": t.__name__, "items": [self.enc(x) for x in items[:MAX_ITEMS]], "len": len(items)}
        if isinstance(obj, types.MethodType):
            return {"type": "method", "name": obj.__func__.__qualname__}
        if isinstance(obj, types.FunctionType):
            code = obj.__code__
            params = list(code.co_varnames[: code.co_argcount + code.co_kwonlyargcount])
            return {"type": "function", "name": obj.__qualname__, "params": params}
        if isinstance(obj, type):
            attrs = [[k, self.enc(v)] for k, v in vars(obj).items() if not (k.startswith("__") and k.endswith("__"))]
            return {"type": "class", "name": obj.__name__, "bases": [b.__name__ for b in obj.__bases__ if b is not object], "attrs": attrs[:MAX_ITEMS]}
        attrs = []
        d = getattr(obj, "__dict__", None)
        if isinstance(d, dict):
            attrs = [[k, self.enc(v)] for k, v in list(d.items())[:MAX_ITEMS]]
        return {"type": "instance", "cls": t.__name__, "attrs": attrs}

    def children(self, obj):
        if isinstance(obj, dict):
            for k, v in list(obj.items())[:MAX_ITEMS]:
                yield k
                yield v
        elif isinstance(obj, (list, tuple, set, frozenset)):
            yield from list(obj)[:MAX_ITEMS]
        elif isinstance(obj, type):
            yield from [v for k, v in vars(obj).items() if not (k.startswith("__") and k.endswith("__"))]
        elif isinstance(obj, types.MethodType):
            return
        elif not isinstance(obj, types.FunctionType):
            d = getattr(obj, "__dict__", None)
            if isinstance(d, dict):
                yield from list(d.values())[:MAX_ITEMS]

    # ── snapshot ──
    def frame_vars(self, frame):
        if frame.f_code.co_name == "<module>":
            items = [(k, v) for k, v in frame.f_globals.items() if not k.startswith("__") and k not in self.hidden]
        else:
            items = [(k, v) for k, v in frame.f_locals.items() if not (k.startswith(".") or (k.startswith("__") and k.endswith("__")))]
        return items

    def snapshot(self, frame, event, arg):
        chain = []
        f = frame
        while f is not None:
            if f.f_code.co_filename == STUDENT_FILE:
                chain.append(f)
            f = f.f_back
        chain.reverse()
        stack = []
        roots = []
        for fr in chain:
            name = fr.f_code.co_name
            variables = []
            for k, v in self.frame_vars(fr):
                e = self.enc(v)
                variables.append([k, e])
                if "r" in e:
                    roots.append(v)
            stack.append({"name": name, "line": fr.f_lineno, "vars": variables})
        # walk reachable objects
        heap = {}
        seen = set()
        queue = list(roots)
        while queue and len(heap) < MAX_OBJECTS:
            obj = queue.pop(0)
            if id(obj) in seen:
                continue
            seen.add(id(obj))
            e = self.enc(obj)
            if "r" not in e:
                continue
            heap[str(e["r"])] = self.describe(obj)
            for child in self.children(obj):
                ce = self.enc(child)
                if "r" in ce and id(child) not in seen:
                    queue.append(child)
        step = {
            "event": event,
            "line": frame.f_lineno,
            "func": frame.f_code.co_name,
            "stack": stack,
            "heap": heap,
            "out": len(self.out.getvalue()),
        }
        if event == "return":
            step["ret"] = self.enc(arg)
            if "r" in step["ret"]:
                heap[str(step["ret"]["r"])] = self.describe(arg)
        if event == "exception":
            exc_type, exc_value, _ = arg
            step["exc"] = {"type": exc_type.__name__, "msg": _short(str(exc_value), 300)}
        return step

    def trace(self, frame, event, arg):
        if frame.f_code.co_filename != STUDENT_FILE:
            return None
        if event == "call" and frame.f_code.co_name == "<module>":
            return self.trace  # entering the program itself (line 0) is not a useful step
        if event in ("line", "call", "return", "exception"):
            if len(self.steps) >= self.max_steps:
                self.truncated = True
                self.stop(frame)
                return None
            self.steps.append(self.snapshot(frame, event, arg))
        return self.trace

    def stop(self, frame):
        sys.settrace(None)
        f = frame
        while f is not None:
            f.f_trace = None
            f = f.f_back


def _make_input(out, stdin_text):
    lines = io.StringIO(stdin_text or "")

    def _input(prompt=""):
        out.write(str(prompt))
        line = lines.readline()
        if not line:
            raise EOFError("input() has no more lines. Type the input values in the Input box (one per line).")
        line = line.rstrip("\n")
        out.write(line + "\n")
        return line

    return _input


def _error_info(exc, tb):
    line = None
    if isinstance(exc, SyntaxError):
        line = exc.lineno
    t = tb
    frames = []
    while t is not None:
        if t.tb_frame.f_code.co_filename == STUDENT_FILE:
            line = t.tb_lineno
            frames.append({"line": t.tb_lineno, "func": t.tb_frame.f_code.co_name})
        t = t.tb_next
    return {"type": type(exc).__name__, "msg": _short(str(exc), 500), "line": line, "frames": frames}


def run_code(src, mode="run", stdin="", max_steps=MAX_STEPS):
    out = io.StringIO()
    result = {"mode": mode, "steps": [], "stdout": "", "error": None, "truncated": False, "traceAvailable": mode == "trace", "note": None}
    if mode == "trace" and ("threading" in src or "asyncio" in src or "async def" in src):
        mode = "run"
        result["traceAvailable"] = False
        result["note"] = "unsupported-construct"
    try:
        code = compile(src, STUDENT_FILE, "exec")
    except SyntaxError as e:
        result["error"] = _error_info(e, None)
        result["traceAvailable"] = False
        return json.dumps(result)

    b = dict(vars(builtins))
    b["input"] = _make_input(out, stdin)
    g = {"__name__": "__main__", "__builtins__": b}
    tracer = _Tracer(out, max_steps) if mode == "trace" else None
    old_stdout, old_stderr = sys.stdout, sys.stderr
    sys.stdout = out
    sys.stderr = out
    try:
        if tracer:
            sys.settrace(tracer.trace)
        exec(code, g)
    except BaseException as e:  # report every error, including SystemExit / KeyboardInterrupt
        result["error"] = _error_info(e, e.__traceback__)
    finally:
        sys.settrace(None)
        sys.stdout, sys.stderr = old_stdout, old_stderr
    result["stdout"] = out.getvalue()
    if tracer:
        result["steps"] = tracer.steps
        result["truncated"] = tracer.truncated
    try:
        return json.dumps(result)
    except (TypeError, ValueError):
        # Should not happen (all values are encoded as strings), but never fail silently.
        result["steps"] = []
        result["traceAvailable"] = False
        result["note"] = "trace-encoding-failed"
        return json.dumps(result)
