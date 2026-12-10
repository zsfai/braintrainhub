import bank from '../../data/nerdle-lite-puzzles.json';
import { updateBest, loadJson, type ScoreBoard } from '../shared/storage';
import { appendSession, formatSessionTime, loadSessions } from '../shared/sessionLog';
import { bindKeys } from '../shared/keyboard';
import { renderSessionList } from '../shared/stats';
import { pageLocaleFromDocument } from '../../i18n/locale-dom';
import { getToolMessages } from '../../i18n/tool-messages';

const TOOL_KEY = 'nerdle';
const LENGTH = 8;
const MAX_TRIES = 6;
const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '+', '-', '*', '/', '='];
const DISPLAY: Record<string, string> = { '*': '×', '/': '÷', '-': '−' };

type Diff = 'easy' | 'medium' | 'hard';
type Mark = 'correct' | 'present' | 'absent';
type Puzzle = { id: string; equation: string };

const BANK = bank as Record<Diff, Puzzle[]>;
const RANK: Record<Mark, number> = { absent: 0, present: 1, correct: 2 };

function formatMs(ms: number): string {
  const total = Math.floor(ms / 1000);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function pickPuzzle(diff: Diff, used: Set<string>): Puzzle {
  const list = BANK[diff] ?? BANK.easy;
  const pool = list.filter((p) => !used.has(p.id));
  const src = pool.length ? pool : list;
  return src[Math.floor(Math.random() * src.length)]!;
}

function isNumber(s: string): boolean {
  return /^\d+$/.test(s) && (s.length === 1 || s[0] !== '0');
}

/** Evaluates `a op b op c…` with × ÷ before + −; null when malformed or dividing by zero. */
function evaluate(expr: string): number | null {
  const tokens = expr.match(/\d+|[+\-*/]/g);
  if (!tokens || tokens.join('') !== expr || tokens.length % 2 === 0) return null;
  const terms: number[] = [];
  const addOps: string[] = [];
  for (let i = 0; i < tokens.length; i += 2) {
    if (!isNumber(tokens[i]!)) return null;
    const n = Number(tokens[i]);
    const op = tokens[i - 1];
    if (op === '*') terms[terms.length - 1]! *= n;
    else if (op === '/') {
      if (n === 0) return null;
      terms[terms.length - 1]! /= n;
    } else {
      if (op) addOps.push(op);
      terms.push(n);
    }
  }
  return addOps.reduce((acc, op, i) => (op === '+' ? acc + terms[i + 1]! : acc - terms[i + 1]!), terms[0]!);
}

function isValidEquation(guess: string): boolean {
  const parts = guess.split('=');
  if (parts.length !== 2 || !isNumber(parts[1]!)) return false;
  const lhs = evaluate(parts[0]!);
  return lhs != null && Math.abs(lhs - Number(parts[1])) < 1e-9;
}

function scoreGuess(guess: string, answer: string): Mark[] {
  const marks: Mark[] = Array(LENGTH).fill('absent');
  const remaining: Record<string, number> = {};
  for (let i = 0; i < LENGTH; i++) {
    if (guess[i] === answer[i]) marks[i] = 'correct';
    else remaining[answer[i]!] = (remaining[answer[i]!] ?? 0) + 1;
  }
  for (let i = 0; i < LENGTH; i++) {
    const ch = guess[i]!;
    if (marks[i] !== 'correct' && remaining[ch]) {
      marks[i] = 'present';
      remaining[ch] -= 1;
    }
  }
  return marks;
}

export function initNerdle(root: HTMLElement) {
  const locale = pageLocaleFromDocument();
  const m = getToolMessages(locale).nerdle;

  const diffSelect = root.querySelector<HTMLSelectElement>('[data-diff]')!;
  const startBtn = root.querySelector<HTMLButtonElement>('[data-start]')!;
  const clearBtn = root.querySelector<HTMLButtonElement>('[data-clear]')!;
  const enterBtn = root.querySelector<HTMLButtonElement>('[data-enter]')!;
  const timerEl = root.querySelector<HTMLElement>('[data-timer]')!;
  const triesEl = root.querySelector<HTMLElement>('[data-tries]')!;
  const bestEl = root.querySelector<HTMLElement>('[data-best]')!;
  const lastEl = root.querySelector<HTMLElement>('[data-last]')!;
  const grid = root.querySelector<HTMLElement>('[data-grid]')!;
  const pad = root.querySelector<HTMLElement>('[data-pad]')!;
  const feedback = root.querySelector<HTMLElement>('[data-feedback]')!;
  const sessionsEl = root.querySelector<HTMLElement>('[data-sessions]')!;

  let diff: Diff = 'easy';
  let puzzle: Puzzle | null = null;
  let guesses: string[] = [];
  let marks: Mark[][] = [];
  let current = '';
  let playing = false;
  let startedAt = 0;
  let raf = 0;
  const usedIds: Record<Diff, Set<string>> = {
    easy: new Set(),
    medium: new Set(),
    hard: new Set(),
  };

  function paintScores() {
    const scores = loadJson<ScoreBoard>(`bth:nerdle:${diff}`, {});
    bestEl.textContent = scores.best != null ? formatMs(scores.best) : '—';
    lastEl.textContent = scores.last != null ? formatMs(scores.last) : '—';
  }

  function paintSessions() {
    const lines = loadSessions(TOOL_KEY).map((s) => {
      const t = s.metrics.timeMs as number;
      const d = String(s.metrics.diff ?? '');
      const n = s.metrics.tries as number;
      const r = s.metrics.solved ? '✓' : '✗';
      return `${formatSessionTime(s.at)} · ${d} ${r} ${n}/${MAX_TRIES} · ${formatMs(t)}`;
    });
    renderSessionList(sessionsEl, lines);
  }

  function tick() {
    if (!playing) return;
    timerEl.textContent = formatMs(performance.now() - startedAt);
    raf = requestAnimationFrame(tick);
  }

  function paintBoard() {
    const cells = grid.querySelectorAll<HTMLElement>('.nerdle-cell');
    cells.forEach((cell, i) => {
      const row = Math.floor(i / LENGTH);
      const col = i % LENGTH;
      const ch = row < guesses.length ? guesses[row]![col] : row === guesses.length ? current[col] : undefined;
      cell.className = 'nerdle-cell';
      cell.textContent = ch ? (DISPLAY[ch] ?? ch) : '';
      if (row < guesses.length) cell.classList.add(`is-${marks[row]![col]}`);
      else if (row === guesses.length && playing) {
        cell.classList.add('is-current');
        if (ch) cell.classList.add('is-filled');
      }
    });

    const keyMarks: Record<string, Mark> = {};
    guesses.forEach((g, r) => {
      for (let i = 0; i < LENGTH; i++) {
        const prev = keyMarks[g[i]!];
        const next = marks[r]![i]!;
        if (!prev || RANK[next] > RANK[prev]) keyMarks[g[i]!] = next;
      }
    });
    pad.querySelectorAll<HTMLButtonElement>('[data-key]').forEach((btn) => {
      const mark = keyMarks[btn.dataset.key!];
      btn.className = 'nerdle-pad__btn';
      if (mark) btn.classList.add(`is-${mark}`);
    });
  }

  function buildBoard() {
    grid.innerHTML = '';
    for (let i = 0; i < LENGTH * MAX_TRIES; i++) {
      const cell = document.createElement('div');
      cell.className = 'nerdle-cell';
      grid.appendChild(cell);
    }
  }

  function buildPad() {
    pad.innerHTML = '';
    for (const key of KEYS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'nerdle-pad__btn';
      btn.dataset.key = key;
      btn.textContent = DISPLAY[key] ?? key;
      btn.addEventListener('click', () => typeChar(key));
      pad.appendChild(btn);
    }
  }

  function finish(solved: boolean) {
    playing = false;
    cancelAnimationFrame(raf);
    const elapsed = performance.now() - startedAt;
    timerEl.textContent = formatMs(elapsed);
    if (solved) updateBest(`bth:nerdle:${diff}`, elapsed, 'min');
    paintScores();
    appendSession(TOOL_KEY, { diff, timeMs: elapsed, tries: guesses.length, solved });
    paintSessions();
    if (solved) {
      feedback.textContent = m.complete(formatMs(elapsed), guesses.length);
      feedback.className = 'tool-feedback is-ok';
    } else {
      feedback.textContent = m.lost(puzzle!.equation.replace(/[*/-]/g, (c) => DISPLAY[c]!));
      feedback.className = 'tool-feedback is-bad';
    }
    startBtn.textContent = m.again;
    paintBoard();
  }

  function typeChar(ch: string) {
    if (!playing || current.length >= LENGTH) return;
    current += ch;
    paintBoard();
  }

  function backspace() {
    if (!playing || !current) return;
    current = current.slice(0, -1);
    paintBoard();
  }

  function submit() {
    if (!playing || !puzzle) return;
    if (current.length < LENGTH) {
      feedback.textContent = m.invalidLength;
      feedback.className = 'tool-feedback is-bad';
      return;
    }
    if (!isValidEquation(current)) {
      feedback.textContent = m.invalidEquation;
      feedback.className = 'tool-feedback is-bad';
      return;
    }
    guesses.push(current);
    marks.push(scoreGuess(current, puzzle.equation));
    triesEl.textContent = `${guesses.length}/${MAX_TRIES}`;
    const solved = current === puzzle.equation;
    current = '';
    if (solved || guesses.length >= MAX_TRIES) {
      finish(solved);
      return;
    }
    feedback.textContent = m.progress(MAX_TRIES - guesses.length);
    feedback.className = 'tool-feedback';
    paintBoard();
  }

  function start() {
    cancelAnimationFrame(raf);
    diff = (diffSelect.value as Diff) || 'easy';
    const p = pickPuzzle(diff, usedIds[diff]);
    usedIds[diff].add(p.id);
    if (usedIds[diff].size >= (BANK[diff]?.length ?? 0)) usedIds[diff].clear();
    puzzle = p;
    guesses = [];
    marks = [];
    current = '';
    triesEl.textContent = `0/${MAX_TRIES}`;
    timerEl.textContent = '0:00';
    playing = true;
    startedAt = performance.now();
    startBtn.textContent = m.inProgress;
    feedback.textContent = m.prep;
    feedback.className = 'tool-feedback';
    paintBoard();
    paintScores();
    raf = requestAnimationFrame(tick);
  }

  startBtn.addEventListener('click', () => start());
  clearBtn.addEventListener('click', () => backspace());
  enterBtn.addEventListener('click', () => submit());
  diffSelect.addEventListener('change', () => {
    diff = (diffSelect.value as Diff) || 'easy';
    paintScores();
  });

  const keyMap: Record<string, () => void> = {
    ' ': () => {
      if (!playing) start();
    },
    enter: () => submit(),
    backspace: () => backspace(),
    delete: () => backspace(),
    x: () => typeChar('*'),
  };
  for (const key of KEYS) keyMap[key] = () => typeChar(key);
  bindKeys(keyMap);

  buildBoard();
  buildPad();
  paintScores();
  paintSessions();
  feedback.textContent = m.idle;
  start();
}
