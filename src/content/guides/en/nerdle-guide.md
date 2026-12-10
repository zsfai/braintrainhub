---
title: "Nerdle: Rules, What It Trains, Evidence Bounds, and How to Practice"
description: "Nerdle is Wordle for numbers: guess an 8-character equation in 6 tries. Covers rules and color clues, the mental-math and working-memory skills it trains, how to use the lite online build, and when to move to nerdle.pro."
h1: "Nerdle Guide"
directAnswer: "Nerdle asks you to guess a hidden 8-character equation in 6 tries (digits and + − × ÷, exactly one =, multiplication and division before addition and subtraction). After each guess, green means right character in the right spot, purple means right character in the wrong spot, and gray means not in the equation. It mainly trains mental arithmetic, hypothesis testing, and working-memory maintenance. This site offers easy/medium/hard lite practice with local scores; daily puzzles, unlimited practice, and Mini/Micro/Maxi boards live on nerdle.pro. Near transfer (fewer, steadier guesses) is reasonable; do not expect better math grades or IQ from Nerdle alone."
order: 7
category: "Tool Guide"
level: beginner
related:
  - cognitive-training-evidence
  - sudoku-guide
  - nback-guide
updated: "2026-12-10"
relatedTools:
  - nerdle
  - sudoku
---

[Nerdle](/en/tools/nerdle/) is often called "Wordle for numbers": the rules take a minute to learn, but every guess must satisfy two kinds of constraints at once—the equation must be true, and it must respect the color clues so far. This site ships a **lite practice build**; for daily puzzles, unlimited practice, or Mini/Micro/Maxi boards, use [nerdle.pro](https://nerdle.pro/).

## Rules at a Glance

- The answer is an **8-character** equation, e.g. `12+34=46`, `81*5=405`, `282/3=94`  
- Only `0–9`, `+`, `−`, `×`, `÷`, and **one** `=` are allowed; the right side is a whole number  
- Standard order of operations: **× and ÷ before + and −**  
- Every guess must itself be a **valid equation**, otherwise it does not count  
- After you submit, each tile changes color:

| Color | Meaning |
|---|---|
| Green | Right character, right spot |
| Purple | Character is in the answer, but not in this spot |
| Gray | Character is not in the answer (or all copies are already used) |

## Mechanism: What Nerdle Trains

Compared with [Sudoku](/en/tools/sudoku/), where digits are just symbols, Nerdle puts **arithmetic** back at the center of reasoning:

- **Mental math and number sense**: you must compute a true equation before every guess  
- **Hypothesis testing**: rule out characters and positions from colors, then build a next guess that is both valid and informative  
- **Working-memory maintenance**: hold which digits are excluded, which positions are locked, and which characters are merely present  
- **Impulse control**: resist typing a "correct but low-information" equation  

Unlike the forced updating of [N-Back](/en/tools/n-back/), Nerdle is **self-paced constraint reasoning**. Background: [Working memory basics](/en/principles/working-memory-basics/).

## How to Practice

### Base protocol (5–10 minutes)

1. Silence notifications and open the [Nerdle tool](/en/tools/nerdle/) in a single window  
2. Start on Easy (addition/subtraction only); once you reliably solve in 4 tries, move to Medium (multiplication) and Hard (division)  
3. Type digits and `+ - * / =` on your keyboard; Enter submits, Backspace deletes  
4. Check time and tries, then go straight into one real task  

### Strategy notes

- **Open for coverage**: use an equation with many different digits and operators to learn what is present  
- **Lock the `=` position early**: it tells you whether the result has 1, 2, or 3 digits  
- **Use magnitude**: two 2-digit numbers sum to at most three digits; products grow faster  
- **Remember commutativity**: `a+b` and `b+a` are both valid—purple often means "swap the order"  
- **Drop a level when stuck**: grinding turns practice into anxiety  

### Online + offline

Nerdle works on paper too: one person sets the equation, the other guesses—good for families or classrooms (see [Offline drills](/en/methods/offline-drills/)). Use the lite build here for timing, difficulty levels, and local scores; use [nerdle.pro](https://nerdle.pro/) for daily puzzles and more boards.

## What It Trains—and What It Does Not

### It trains

- Fast mental arithmetic and order-of-operations awareness  
- Building and testing candidates under several constraints  
- A short, finishable numeric-reasoning warm-up  

### It does not train / guarantee

- Structured math curriculum skills (algebra, geometry, etc.)  
- General IQ or academic far transfer  
- A replacement for forced-updating paradigms like [N-Back](/en/tools/n-back/)  

For a cautious view of far transfer, see the [cognitive training evidence guide](/en/guides/cognitive-training-evidence/).

## Reasonable Expectations

| Timeframe | Likely | Do not expect |
|---|---|---|
| Days | More informative openers, fewer invalid equations | "Seeing the answer instantly" |
| Weeks | Lower average tries and time at the same level | Automatic math-test gains |
| With a calmer environment | Easier to sit down and finish something small | Quitting short video through Nerdle alone |

## Pairing With Other Tools and Guides

- Logic warm-ups: alternate with the [Sudoku guide](/en/guides/sudoku-guide/)—one is symbolic constraints, the other arithmetic constraints  
- Working-memory spine: lead with the [N-Back guide](/en/guides/nback-guide/); Nerdle is a supplement  
- Getting started: in the [7-day reset](/en/plans/7-day-reset/), one Easy Nerdle works as a structured buffer  
- Daily puzzles and more modes: visit [nerdle.pro](https://nerdle.pro/)  

## Bottom Line

Guess informatively first, then faster; train, then do real work. Lite practice lives here; daily puzzles and more boards live on nerdle.pro.
