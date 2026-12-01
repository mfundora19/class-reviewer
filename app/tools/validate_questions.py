#!/usr/bin/env python3
"""Validate question data files for the ReviewApp content.

Checks:
- Overall brace/bracket balance per file.
- Every multi question has 1-4 correct answers (generation spec).
- Every multi question has at least one incorrect option (a distractor).
- Multi answer indices are in range and unique.
- mcq answers are single numbers (not arrays).
- fill answers are non-empty strings; `accepts` (fill only) holds
  non-empty strings.
"""
import glob
import re

BRACES = [('{', '}'), ('[', ']')]


def split_objects(src):
    """Split the items array of a register(...) call into top-level objects."""
    m = re.search(r'items:\s*\[', src)
    if not m:
        return []
    i = src.index('[', m.start())
    depth = 0
    body = None
    for k in range(i, len(src)):
        c = src[k]
        if c in '[{':
            depth += 1
        elif c in ']}':
            depth -= 1
            if depth == 0:
                body = src[i + 1:k]
                break
    if body is None:
        return []
    objs = []
    d = 0
    start = 0
    for k, c in enumerate(body):
        if c == '{':
            d += 1
        elif c == '}':
            d -= 1
            if d == 0:
                objs.append(body[start:k + 1])
                start = k + 1
    return objs


def count_options(obj):
    m = re.search(r'options:\s*\[', obj)
    if not m:
        return 0
    so = m.end() - 1
    dep = 0
    for k in range(so, len(obj)):
        if obj[k] == '[':
            dep += 1
        elif obj[k] == ']':
            dep -= 1
            if dep == 0:
                inner = obj[m.end():k]
                return len(re.findall(r'"(?:[^"\\]|\\.)*"', inner))
    return 0


def extract_q(obj):
    m = re.search(r'q:\s*"(.*?)",', obj)
    return m.group(1)[:60] if m else '?'


def main():
    issues = []
    for f in sorted(glob.glob('certifications/linux-plus/questions/*.js')):
        src = open(f, encoding='utf-8').read()
        for op, cl in BRACES:
            if src.count(op) != src.count(cl):
                issues.append('UNBALANCED %s%s in %s' % (op, cl, f))
        for oi, obj in enumerate(split_objects(src)):
            tm = re.search(r'type:\s*"([^"]+)"', obj)
            typ = tm.group(1) if tm else '?'
            q = extract_q(obj)
            vm = re.search(r'answer:\s*(\[[^\]]*\]|true|false|"[^"]*"|\d+)', obj)
            nopts = count_options(obj)
            if typ == 'multi':
                if vm is None:
                    issues.append('%s #%d multi missing answer (q: %s)' % (f, oi, q))
                    continue
                arr = re.sub(r'[\s\[\]]', '', vm.group(1))
                nums = [int(x) for x in arr.split(',') if x != '']
                ns = len(nums)
                if not (1 <= ns <= 4):
                    issues.append('%s #%d multi has %d correct answers (q: %s)' % (f, oi, ns, q))
                if nopts and ns >= nopts:
                    issues.append('%s #%d multi no distractor (%d/%d correct) (q: %s)' % (f, oi, ns, nopts, q))
                if any(x < 0 or x >= nopts for x in nums):
                    issues.append('%s #%d multi answer index out of range (q: %s)' % (f, oi, q))
                if len(set(nums)) != len(nums):
                    issues.append('%s #%d multi duplicate answer indices (q: %s)' % (f, oi, q))
            elif typ == 'mcq':
                if vm is None or vm.group(1).startswith('['):
                    issues.append('%s #%d mcq bad answer (q: %s)' % (f, oi, q))
            if typ == 'fill':
                if vm is None or not vm.group(1).startswith('"') or vm.group(1) == '""':
                    issues.append('%s #%d fill answer missing/empty (q: %s)' % (f, oi, q))
                am = re.search(r'accepts:\s*\[(.*?)\]', obj)
                if am:
                    items = re.findall(r'"(?:[^"\\]|\\.)*"', am.group(1))
                    if not items or any(x.strip() == '""' for x in items):
                        issues.append('%s #%d fill accepts must be non-empty strings (q: %s)' % (f, oi, q))
            else:
                if re.search(r'accepts:', obj):
                    issues.append('%s #%d `accepts` used outside fill questions (q: %s)' % (f, oi, q))

    if issues:
        print('ISSUES FOUND:')
        for x in issues:
            print(' -', x)
        raise SystemExit(1)
    print('ALL OK: multi 1-4 correct with distractor, in-range indices, fill answers + accepts valid, balanced files')


if __name__ == '__main__':
    main()