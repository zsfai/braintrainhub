#!/usr/bin/env python3
"""Generate a small 8-character Nerdle lite bank for BrainTrainLab."""
from __future__ import annotations

import json
import random
from fractions import Fraction
from pathlib import Path

OUT = Path(__file__).resolve().parents[1] / "src" / "data" / "nerdle-lite-puzzles.json"
PER_DIFF = 40
LENGTH = 8

# Operand digit-length patterns for each LHS length (operators fill the gaps).
PATTERNS = {
    4: [(1, 2), (2, 1)],
    5: [(2, 2), (1, 3), (3, 1), (1, 1, 1)],
    6: [(2, 3), (3, 2), (1, 1, 2), (1, 2, 1), (2, 1, 1)],
}


def rand_num(digits: int) -> int:
    if digits == 1:
        return random.randint(0, 9)
    return random.randint(10 ** (digits - 1), 10**digits - 1)


def evaluate(nums: list[int], ops: list[str]) -> Fraction | None:
    """Standard precedence; divisions must be exact so puzzles stay integer-friendly."""
    terms: list[Fraction] = [Fraction(nums[0])]
    add_ops: list[str] = []
    for op, n in zip(ops, nums[1:]):
        if op == "*":
            terms[-1] *= n
        elif op == "/":
            if n == 0 or terms[-1] % n != 0:
                return None
            terms[-1] /= n
        else:
            add_ops.append(op)
            terms.append(Fraction(n))
    total = terms[0]
    for op, t in zip(add_ops, terms[1:]):
        total = total + t if op == "+" else total - t
    return total


def difficulty(ops: list[str]) -> str:
    if "/" in ops:
        return "hard"
    if "*" in ops:
        return "medium"
    return "easy"


def main() -> None:
    random.seed(20261210)
    buckets: dict[str, set[str]] = {"easy": set(), "medium": set(), "hard": set()}
    for _ in range(400_000):
        if all(len(b) >= PER_DIFF * 3 for b in buckets.values()):
            break
        lhs_len = random.choice(list(PATTERNS))
        pattern = random.choice(PATTERNS[lhs_len])
        nums = [rand_num(d) for d in pattern]
        ops = [random.choice("+-*/") for _ in pattern[1:]]
        val = evaluate(nums, ops)
        if val is None or val.denominator != 1 or val < 0:
            continue
        rhs = str(val.numerator)
        lhs = "".join(str(n) + op for n, op in zip(nums, ops + [""]))
        eq = f"{lhs}={rhs}"
        if len(eq) != LENGTH:
            continue
        # Skip trivial forms like 0*... or ...*1 that make guesses too easy.
        if any(n == 0 for n in nums) or any(op in "*/" and n == 1 for op, n in zip(ops, nums[1:])):
            continue
        buckets[difficulty(ops)].add(eq)

    out: dict[str, list[dict[str, str]]] = {}
    for diff, eqs in buckets.items():
        picked = random.sample(sorted(eqs), min(PER_DIFF, len(eqs)))
        out[diff] = [{"id": f"lite-{diff}-{i + 1}", "equation": e} for i, e in enumerate(picked)]
        print(diff, len(out[diff]))

    OUT.write_text(json.dumps(out, ensure_ascii=False), encoding="utf-8")
    print("wrote", OUT)


if __name__ == "__main__":
    main()
