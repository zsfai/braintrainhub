#!/usr/bin/env python3
"""Generate a small unique-solution Kakuro lite bank for BrainTrainLab."""
from __future__ import annotations

import json
import random
from pathlib import Path

OUT = Path(__file__).resolve().parents[1] / "src" / "data" / "kakuro-lite-puzzles.json"


def extract_runs(w: int, h: int, cells: list):
    runs = []
    for r in range(h):
        for c in range(w):
            i = r * w + c
            cell = cells[i]
            if not isinstance(cell, dict):
                continue
            if cell.get("a"):
                idxs = []
                cc = c + 1
                while cc < w and cells[r * w + cc] == 0:
                    idxs.append(r * w + cc)
                    cc += 1
                if idxs:
                    runs.append((cell["a"], idxs))
            if cell.get("d"):
                idxs = []
                rr = r + 1
                while rr < h and cells[rr * w + c] == 0:
                    idxs.append(rr * w + c)
                    rr += 1
                if idxs:
                    runs.append((cell["d"], idxs))
    return runs


def solve_count(w: int, h: int, cells: list, limit: int = 2):
    runs = extract_runs(w, h, cells)
    whites = [i for i, c in enumerate(cells) if c == 0]
    values: dict[int, int] = {}
    sols: list[dict[int, int]] = []

    def ok(idx: int, digit: int) -> bool:
        for sm, cs in runs:
            if idx not in cs:
                continue
            placed: list[int] = []
            for ci in cs:
                v = digit if ci == idx else values.get(ci)
                if v is not None:
                    if v in placed:
                        return False
                    placed.append(v)
            if len(placed) == len(cs):
                if sum(placed) != sm:
                    return False
            else:
                rem = len(cs) - len(placed)
                rem_sum = sm - sum(placed)
                unused = [d for d in range(1, 10) if d not in placed]
                if len(unused) < rem:
                    return False
                lo = sum(sorted(unused)[:rem])
                hi = sum(sorted(unused, reverse=True)[:rem])
                if rem_sum < lo or rem_sum > hi:
                    return False
        return True

    def cand(idx: int) -> list[int]:
        opts = set(range(1, 10))
        for sm, cs in runs:
            if idx not in cs:
                continue
            known = {ci: values[ci] for ci in cs if ci in values}
            used = set(known.values())
            rem = len(cs) - len(known)
            rem_sum = sm - sum(known.values())
            if rem == 1:
                opts &= {rem_sum} if rem_sum not in used and 1 <= rem_sum <= 9 else set()
                continue
            unused = [d for d in range(1, 10) if d not in used]
            keep = set()
            for d in unused:
                left = rem - 1
                rest = [x for x in unused if x != d]
                if left > len(rest):
                    continue
                lo = d + sum(sorted(rest)[:left])
                hi = d + sum(sorted(rest, reverse=True)[:left])
                if lo <= rem_sum <= hi:
                    keep.add(d)
            opts &= keep
        return sorted(opts)

    def dfs() -> None:
        if len(sols) >= limit:
            return
        empty = [i for i in whites if i not in values]
        if not empty:
            sols.append(dict(values))
            return
        best = None
        bestc = None
        for i in empty:
            c = cand(i)
            if bestc is None or len(c) < len(bestc):
                best, bestc = i, c
                if len(c) == 0:
                    break
        if not bestc:
            return
        for d in bestc:
            if not ok(best, d):
                continue
            values[best] = d
            dfs()
            del values[best]
            if len(sols) >= limit:
                return

    dfs()
    return sols


def pack(w: int, h: int, flat: list, pid: str):
    sols = solve_count(w, h, flat, 2)
    if len(sols) != 1:
        return None
    sol = sols[0]
    rows = []
    srows = []
    for r in range(h):
        row = []
        srow = []
        for c in range(w):
            cell = flat[r * w + c]
            if cell == "B":
                row.append("B")
                srow.append(None)
            elif isinstance(cell, dict):
                row.append({"d": cell.get("d", 0), "a": cell.get("a", 0)})
                srow.append(None)
            else:
                row.append(0)
                srow.append(sol[r * w + c])
        rows.append(row)
        srows.append(srow)
    return {"id": pid, "width": w, "height": h, "cells": rows, "solution": srows}


def make_from_filled(w: int, h: int, mask: list[int], digits: list[int]):
    cells: list = ["B"] * (w * h)
    for i, m in enumerate(mask):
        if m:
            cells[i] = 0
    for r in range(h):
        for c in range(w):
            i = r * w + c
            if not mask[i]:
                continue
            if c == 0 or not mask[r * w + c - 1]:
                lc = r * w + (c - 1) if c > 0 else None
                idxs = []
                cc = c
                while cc < w and mask[r * w + cc]:
                    idxs.append(r * w + cc)
                    cc += 1
                sm = sum(digits[j] for j in idxs)
                if lc is not None and not mask[lc]:
                    if cells[lc] == "B":
                        cells[lc] = {"d": 0, "a": 0}
                    if isinstance(cells[lc], dict):
                        cells[lc]["a"] = sm
            if r == 0 or not mask[(r - 1) * w + c]:
                uc = (r - 1) * w + c if r > 0 else None
                idxs = []
                rr = r
                while rr < h and mask[rr * w + c]:
                    idxs.append(rr * w + c)
                    rr += 1
                sm = sum(digits[j] for j in idxs)
                if uc is not None and not mask[uc]:
                    if cells[uc] == "B":
                        cells[uc] = {"d": 0, "a": 0}
                    if isinstance(cells[uc], dict):
                        cells[uc]["d"] = sm
    flat = []
    for x in cells:
        if x == "B":
            flat.append("B")
        elif isinstance(x, dict):
            flat.append({"d": x.get("d", 0), "a": x.get("a", 0)})
        else:
            flat.append(0)
    return flat


def try_fill(mask: list[int], w: int, h: int, tries: int = 120):
    whites = [i for i, m in enumerate(mask) if m]
    runs: list[list[int]] = []
    for r in range(h):
        for c in range(w):
            i = r * w + c
            if not mask[i]:
                continue
            if c == 0 or not mask[r * w + c - 1]:
                idxs = []
                cc = c
                while cc < w and mask[r * w + cc]:
                    idxs.append(r * w + cc)
                    cc += 1
                runs.append(idxs)
            if r == 0 or not mask[(r - 1) * w + c]:
                idxs = []
                rr = r
                while rr < h and mask[rr * w + c]:
                    idxs.append(rr * w + c)
                    rr += 1
                runs.append(idxs)

    for _ in range(tries):
        assigned: dict[int, int] = {}
        order = sorted(whites, key=lambda i: -sum(1 for run in runs if i in run))

        def dfs(pos: int) -> bool:
            if pos == len(order):
                return True
            i = order[pos]
            used = set()
            for run in runs:
                if i in run:
                    for j in run:
                        if j in assigned:
                            used.add(assigned[j])
            opts = [d for d in range(1, 10) if d not in used]
            random.shuffle(opts)
            for d in opts:
                assigned[i] = d
                if dfs(pos + 1):
                    return True
                del assigned[i]
            return False

        if not dfs(0):
            continue
        digits = [0] * (w * h)
        for i, d in assigned.items():
            digits[i] = d
        flat = make_from_filled(w, h, mask, digits)
        if len(solve_count(w, h, flat, 2)) == 1:
            return pack(w, h, flat, "tmp")
    return None


PATTERNS_5 = [
    [0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 1, 1, 1, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0],
]

PATTERNS_6 = [
    [
        0, 0, 0, 0, 0, 0,
        0, 1, 1, 1, 0, 0,
        0, 1, 1, 1, 0, 0,
        0, 1, 1, 1, 0, 0,
        0, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 0,
    ],
    [
        0, 0, 0, 0, 0, 0,
        0, 1, 1, 0, 0, 0,
        0, 1, 1, 1, 1, 0,
        0, 0, 1, 1, 0, 0,
        0, 0, 1, 1, 0, 0,
        0, 0, 0, 0, 0, 0,
    ],
    [
        0, 0, 0, 0, 0, 0,
        0, 1, 1, 1, 1, 0,
        0, 1, 1, 1, 1, 0,
        0, 1, 1, 1, 1, 0,
        0, 1, 1, 1, 1, 0,
        0, 0, 0, 0, 0, 0,
    ],
]


def main() -> None:
    random.seed(42)
    lite: dict[str, list] = {"easy": [], "medium": [], "hard": []}
    jobs = [
        ("easy", 5, PATTERNS_5, 3),
        ("medium", 6, PATTERNS_6[:2], 3),
        ("hard", 6, PATTERNS_6[1:], 3),
    ]
    for diff, size, patterns, need in jobs:
        seen: set[str] = set()
        for _ in range(800):
            if len(lite[diff]) >= need:
                break
            mask = random.choice(patterns)
            p = try_fill(mask, size, size, tries=100)
            if not p:
                continue
            key = json.dumps(p["cells"], separators=(",", ":"))
            if key in seen:
                continue
            seen.add(key)
            p["id"] = f"lite-{diff}-{len(lite[diff]) + 1}"
            lite[diff].append(p)
            whites = sum(1 for row in p["cells"] for x in row if x == 0)
            print("got", diff, p["id"], "whites", whites)

    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(lite, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print("wrote", OUT, {k: len(v) for k, v in lite.items()}, "bytes", OUT.stat().st_size)
    if any(len(v) < 3 for v in lite.values()):
        raise SystemExit("failed to generate enough unique puzzles")


if __name__ == "__main__":
    main()
