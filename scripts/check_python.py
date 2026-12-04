"""Runs every Python snippet from the site content through real CPython and compares results.

Each item runs in its own subprocess (fresh interpreter, temp working dir) with a timeout.
Usage: python scripts/check_python.py [.python-checks.json]
"""
import json, os, subprocess, sys, tempfile

RUNNER = r'''
import sys, io, json, contextlib, traceback
src = sys.stdin.read()
out = io.StringIO()
err_name = None
err_line = None
try:
    code = compile(src, "<check>", "exec")
    with contextlib.redirect_stdout(out):
        exec(code, {"__name__": "__main__"})
except SyntaxError as e:  # includes IndentationError
    err_name, err_line = type(e).__name__, e.lineno
except BaseException as e:
    err_name = type(e).__name__
    tb = e.__traceback__
    while tb is not None:
        if tb.tb_frame.f_code.co_filename == "<check>":
            err_line = tb.tb_lineno
        tb = tb.tb_next
print(json.dumps({"stdout": out.getvalue(), "error": err_name, "line": err_line}))
'''

def norm(s):
    return "\n".join(line.rstrip() for line in (s or "").rstrip().splitlines())

def main():
    path = sys.argv[1] if len(sys.argv) > 1 else ".python-checks.json"
    items = json.load(open(path, encoding="utf-8"))
    failures = []
    passed = 0
    for it in items:
        with tempfile.TemporaryDirectory() as tmp:
            try:
                p = subprocess.run([sys.executable, "-I", "-c", RUNNER], input=it["code"], capture_output=True,
                                   text=True, encoding="utf-8", timeout=20, cwd=tmp)
            except subprocess.TimeoutExpired:
                failures.append((it["id"], "timeout"))
                continue
        try:
            res = json.loads(p.stdout.strip().splitlines()[-1])
        except Exception:
            failures.append((it["id"], "runner crashed: " + p.stderr[-500:]))
            continue
        problems = []
        if it.get("mustRun") is False and it.get("error") != "*":
            passed += 1  # only checked that it does not crash the runner (mistake examples may raise)
            continue
        exp_err = it.get("error")
        if exp_err == "*":
            if not res["error"]:
                problems.append("expected the starter code to fail its tests, but it passed")
        elif exp_err:
            if res["error"] != exp_err:
                problems.append(f"expected {exp_err}, got {res['error']}")
            if it.get("errorLine") and res["line"] != it["errorLine"]:
                problems.append(f"expected error on line {it['errorLine']}, got line {res['line']}")
        elif res["error"]:
            problems.append(f"unexpected {res['error']} on line {res['line']}")
        if "stdout" in it and it["stdout"] is not None and exp_err != "*":
            if norm(res["stdout"]) != norm(it["stdout"]):
                problems.append("stdout mismatch:\n--- expected ---\n" + norm(it["stdout"]) + "\n--- actual ---\n" + norm(res["stdout"]))
        if problems:
            failures.append((it["id"], "\n".join(problems)))
        else:
            passed += 1
    print(f"Python {sys.version.split()[0]}: {passed}/{len(items)} checks passed")
    for fid, msg in failures:
        print(f"\nFAIL {fid}\n{msg}")
    sys.exit(1 if failures else 0)

if __name__ == "__main__":
    main()
