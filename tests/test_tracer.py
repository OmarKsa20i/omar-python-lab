"""Tests for src/lab/tracer.py using real CPython. Run: python tests/test_tracer.py"""
import json
import os
import sys
import unittest

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "src", "lab"))
import tracer  # noqa: E402


def run(src, mode="trace", stdin=""):
    return json.loads(tracer.run_code(src, mode, stdin))


def var(step, name, frame=-1):
    for k, v in step["stack"][frame]["vars"]:
        if k == name:
            return v
    return None


class TracerTests(unittest.TestCase):
    def test_plain_run_output(self):
        r = run('print("hi")\nprint(1 + 1)', mode="run")
        self.assertEqual(r["stdout"], "hi\n2\n")
        self.assertIsNone(r["error"])
        self.assertEqual(r["steps"], [])

    def test_lines_follow_real_execution(self):
        r = run("x = 1\nif x > 5:\n    y = 2\nz = 3")
        lines = [s["line"] for s in r["steps"] if s["event"] == "line"]
        self.assertEqual(lines, [1, 2, 4])  # line 3 is skipped, as in real execution

    def test_variables_and_mutation(self):
        r = run("a = [1, 2]\nb = a\nb.append(3)\nprint(a)")
        last = r["steps"][-1]
        ra, rb = var(last, "a"), var(last, "b")
        self.assertEqual(ra, rb)  # same object: aliasing is visible
        obj = last["heap"][str(ra["r"])]
        self.assertEqual([i["p"] for i in obj["items"]], ["1", "2", "3"])
        self.assertEqual(r["stdout"], "[1, 2, 3]\n")

    def test_sort_returns_none(self):
        r = run("s = [3, 1, 2]\nres = s.sort()\nprint(res)")
        last = r["steps"][-1]
        self.assertEqual(var(last, "res"), {"p": "None", "t": "NoneType"})
        heap = last["heap"][str(var(last, "s")["r"])]
        self.assertEqual([i["p"] for i in heap["items"]], ["1", "2", "3"])

    def test_function_frames_and_return_value(self):
        r = run("def sq(n):\n    m = n * n\n    return m\n\nv = sq(4)\nprint(v)")
        calls = [s for s in r["steps"] if s["event"] == "call" and s["func"] == "sq"]
        self.assertEqual(len(calls), 1)
        inside = [s for s in r["steps"] if len(s["stack"]) == 2]
        self.assertTrue(inside)
        self.assertEqual(inside[0]["stack"][1]["name"], "sq")
        rets = [s for s in r["steps"] if s["event"] == "return" and s["func"] == "sq"]
        self.assertEqual(rets[0]["ret"], {"p": "16", "t": "int"})
        self.assertEqual(r["stdout"], "16\n")

    def test_recursion_depth_visible(self):
        r = run("def f(n):\n    if n == 1:\n        return 1\n    return n * f(n - 1)\n\nprint(f(3))")
        self.assertEqual(max(len(s["stack"]) for s in r["steps"]), 4)  # module + 3 calls

    def test_objects(self):
        r = run("class P:\n    def __init__(self, n):\n        self.n = n\n\np = P('Omar')")
        last = r["steps"][-1]
        obj = last["heap"][str(var(last, "p")["r"])]
        self.assertEqual(obj["type"], "instance")
        self.assertEqual(obj["cls"], "P")
        self.assertEqual(obj["attrs"], [["n", {"p": "'Omar'", "t": "str"}]])

    def test_dict_and_set(self):
        r = run("d = {'a': 1}\nd['b'] = 2\ns = {3, 1, 2}")
        last = r["steps"][-1]
        self.assertEqual(len(last["heap"][str(var(last, "d")["r"])]["entries"]), 2)
        self.assertEqual([i["p"] for i in last["heap"][str(var(last, "s")["r"])]["items"]], ["1", "2", "3"])

    def test_uncaught_error_reported_with_line(self):
        r = run("nums = [5, 3]\nprint(nums.count(7))\nprint(nums.index(7))")
        self.assertEqual(r["stdout"], "0\n")
        self.assertEqual(r["error"]["type"], "ValueError")
        self.assertEqual(r["error"]["line"], 3)
        self.assertTrue(any(s["event"] == "exception" for s in r["steps"]))

    def test_str_returning_none_prints_then_typeerror(self):
        r = run("class S:\n    def __str__(self):\n        print('Aisha')\n\nprint(S())", mode="run")
        self.assertEqual(r["stdout"], "Aisha\n")
        self.assertEqual(r["error"]["type"], "TypeError")

    def test_syntax_error(self):
        r = run("if x = 3:\n    pass")
        self.assertEqual(r["error"]["type"], "SyntaxError")
        self.assertEqual(r["error"]["line"], 1)
        self.assertFalse(r["traceAvailable"])

    def test_step_limit_truncates_but_program_finishes(self):
        r = run("t = 0\nfor i in range(10000):\n    t += i\nprint(t)")
        self.assertTrue(r["truncated"])
        self.assertLessEqual(len(r["steps"]), tracer.MAX_STEPS)
        self.assertEqual(r["stdout"], "49995000\n")

    def test_input_from_stdin_box(self):
        r = run("name = input('Name? ')\nprint('Hi', name)", mode="run", stdin="Omar\n")
        self.assertEqual(r["stdout"], "Name? Omar\nHi Omar\n")
        r2 = run("input()", mode="run")
        self.assertEqual(r2["error"]["type"], "EOFError")

    def test_unsupported_construct_runs_normally(self):
        r = run("import asyncio\nprint('ok')")
        self.assertFalse(r["traceAvailable"])
        self.assertEqual(r["note"], "unsupported-construct")
        self.assertEqual(r["stdout"], "ok\n")

    def test_tracer_does_not_leak_settrace(self):
        run("x = 1")
        self.assertIsNone(sys.gettrace())

    def test_input_builtin_not_listed_as_variable(self):
        r = run("x = 1")
        names = [k for k, _ in r["steps"][-1]["stack"][0]["vars"]]
        self.assertNotIn("input", names)


if __name__ == "__main__":
    unittest.main(verbosity=1)
