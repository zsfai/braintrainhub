import { loadJson, updateBest, type ScoreBoard } from '../shared/storage';
import { appendSession, formatSessionTime, loadSessions } from '../shared/sessionLog';
import { bindKeys } from '../shared/keyboard';
import { renderSessionList } from '../shared/stats';
import { pageLocaleFromDocument } from '../../i18n/locale-dom';
import { getToolMessages } from '../../i18n/tool-messages';

const TOOL_KEY = 'sudoku';
const SIZE = 9;
type Diff = 'easy' | 'medium' | 'hard';

const CLUE_TARGETS: Record<Diff, number> = {
  easy: 42,
  medium: 34,
  hard: 28,
};

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function formatMs(ms: number): string {
  const total = Math.floor(ms / 1000);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function emptyBoard(): number[] {
  return Array(SIZE * SIZE).fill(0);
}

function idx(r: number, c: number): number {
  return r * SIZE + c;
}

function isSafe(board: number[], r: number, c: number, n: number): boolean {
  for (let i = 0; i < SIZE; i++) {
    if (board[idx(r, i)] === n || board[idx(i, c)] === n) return false;
  }
  const br = Math.floor(r / 3) * 3;
  const bc = Math.floor(c / 3) * 3;
  for (let rr = br; rr < br + 3; rr++) {
    for (let cc = bc; cc < bc + 3; cc++) {
      if (board[idx(rr, cc)] === n) return false;
    }
  }
  return true;
}

function findEmpty(board: number[]): number {
  return board.indexOf(0);
}

function solveCount(board: number[], limit = 2): number {
  const pos = findEmpty(board);
  if (pos < 0) return 1;
  const r = Math.floor(pos / SIZE);
  const c = pos % SIZE;
  let count = 0;
  for (const n of shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9])) {
    if (!isSafe(board, r, c, n)) continue;
    board[pos] = n;
    count += solveCount(board, limit);
    board[pos] = 0;
    if (count >= limit) return count;
  }
  return count;
}

function fillBoard(board: number[]): boolean {
  const pos = findEmpty(board);
  if (pos < 0) return true;
  const r = Math.floor(pos / SIZE);
  const c = pos % SIZE;
  for (const n of shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9])) {
    if (!isSafe(board, r, c, n)) continue;
    board[pos] = n;
    if (fillBoard(board)) return true;
    board[pos] = 0;
  }
  return false;
}

function generatePuzzle(diff: Diff): { puzzle: number[]; solution: number[] } {
  const targetClues = CLUE_TARGETS[diff];
  const removeCount = SIZE * SIZE - targetClues;

  for (let attempt = 0; attempt < 24; attempt++) {
    const solution = emptyBoard();
    fillBoard(solution);
    const puzzle = [...solution];
    const order = shuffle(Array.from({ length: SIZE * SIZE }, (_, i) => i));
    for (let i = 0; i < removeCount; i++) puzzle[order[i]] = 0;
    if (solveCount([...puzzle], 2) === 1) return { puzzle, solution };
  }

  // Fallback: dig one cell at a time while preserving uniqueness
  const solution = emptyBoard();
  fillBoard(solution);
  const puzzle = [...solution];
  const order = shuffle(Array.from({ length: SIZE * SIZE }, (_, i) => i));
  let clues = SIZE * SIZE;
  for (const i of order) {
    if (clues <= targetClues) break;
    const saved = puzzle[i];
    puzzle[i] = 0;
    if (solveCount([...puzzle], 2) !== 1) puzzle[i] = saved;
    else clues -= 1;
  }
  return { puzzle, solution };
}

function conflictsAt(board: number[], pos: number): boolean {
  const v = board[pos];
  if (!v) return false;
  const r = Math.floor(pos / SIZE);
  const c = pos % SIZE;
  for (let i = 0; i < SIZE; i++) {
    if (i !== c && board[idx(r, i)] === v) return true;
    if (i !== r && board[idx(i, c)] === v) return true;
  }
  const br = Math.floor(r / 3) * 3;
  const bc = Math.floor(c / 3) * 3;
  for (let rr = br; rr < br + 3; rr++) {
    for (let cc = bc; cc < bc + 3; cc++) {
      const p = idx(rr, cc);
      if (p !== pos && board[p] === v) return true;
    }
  }
  return false;
}

export function initSudoku(root: HTMLElement): void {
  const m = getToolMessages(pageLocaleFromDocument()).sudoku;
  const grid = root.querySelector<HTMLElement>('[data-grid]')!;
  const pad = root.querySelector<HTMLElement>('[data-pad]')!;
  const timerEl = root.querySelector<HTMLElement>('[data-timer]')!;
  const bestEl = root.querySelector<HTMLElement>('[data-best]')!;
  const lastEl = root.querySelector<HTMLElement>('[data-last]')!;
  const errorsEl = root.querySelector<HTMLElement>('[data-errors]')!;
  const feedback = root.querySelector<HTMLElement>('[data-feedback]')!;
  const sessionsEl = root.querySelector<HTMLElement>('[data-sessions]')!;
  const startBtn = root.querySelector<HTMLButtonElement>('[data-start]')!;
  const clearBtn = root.querySelector<HTMLButtonElement>('[data-clear]')!;
  const diffSelect = root.querySelector<HTMLSelectElement>('[data-diff]')!;

  let diff: Diff = 'easy';
  let puzzle = emptyBoard();
  let solution = emptyBoard();
  let board = emptyBoard();
  let given = new Set<number>();
  let selected = -1;
  let errors = 0;
  let startedAt = 0;
  let raf = 0;
  let playing = false;

  function paintScores() {
    const key = `bth:sudoku:${diff}`;
    const boardScores = loadJson<ScoreBoard>(key, {});
    bestEl.textContent = boardScores.best != null ? formatMs(boardScores.best) : '—';
    lastEl.textContent = boardScores.last != null ? formatMs(boardScores.last) : '—';
  }

  function paintSessions() {
    const lines = loadSessions(TOOL_KEY).map((s) => {
      const t = s.metrics.timeMs as number;
      const d = String(s.metrics.diff ?? '');
      const err = s.metrics.errors as number;
      return `${formatSessionTime(s.at)} · ${d} ${formatMs(t)} · ${err}`;
    });
    if (sessionsEl) renderSessionList(sessionsEl, lines);
  }

  function tick() {
    if (!playing) return;
    timerEl.textContent = formatMs(performance.now() - startedAt);
    raf = requestAnimationFrame(tick);
  }

  function remaining(): number {
    return board.filter((v) => v === 0).length;
  }

  function paintCells() {
    const buttons = grid.querySelectorAll<HTMLButtonElement>('.sudoku-cell');
    buttons.forEach((btn, i) => {
      const v = board[i];
      btn.textContent = v ? String(v) : '';
      btn.classList.toggle('is-given', given.has(i));
      btn.classList.toggle('is-selected', i === selected);
      btn.classList.toggle('is-conflict', playing && conflictsAt(board, i));
      const same =
        selected >= 0 && board[selected] > 0 && v === board[selected] && i !== selected;
      btn.classList.toggle('is-same', same);
      const sr = selected >= 0 ? Math.floor(selected / SIZE) : -1;
      const sc = selected >= 0 ? selected % SIZE : -1;
      const r = Math.floor(i / SIZE);
      const c = i % SIZE;
      const peer =
        selected >= 0 &&
        (r === sr ||
          c === sc ||
          (Math.floor(r / 3) === Math.floor(sr / 3) && Math.floor(c / 3) === Math.floor(sc / 3)));
      btn.classList.toggle('is-peer', peer && i !== selected);
    });
  }

  function buildGrid() {
    grid.innerHTML = '';
    for (let i = 0; i < SIZE * SIZE; i++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sudoku-cell';
      const r = Math.floor(i / SIZE);
      const c = i % SIZE;
      if (c % 3 === 0) btn.classList.add('box-left');
      if (r % 3 === 0) btn.classList.add('box-top');
      if (c === SIZE - 1) btn.classList.add('box-right');
      if (r === SIZE - 1) btn.classList.add('box-bottom');
      btn.addEventListener('click', () => {
        if (!playing) return;
        selected = i;
        paintCells();
      });
      grid.appendChild(btn);
    }
  }

  function buildPad() {
    pad.innerHTML = '';
    for (let n = 1; n <= 9; n++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sudoku-pad__btn';
      btn.textContent = String(n);
      btn.addEventListener('click', () => placeDigit(n));
      pad.appendChild(btn);
    }
  }

  function finish() {
    playing = false;
    cancelAnimationFrame(raf);
    const elapsed = performance.now() - startedAt;
    timerEl.textContent = formatMs(elapsed);
    updateBest(`bth:sudoku:${diff}`, elapsed, 'min');
    paintScores();
    appendSession(TOOL_KEY, { diff, timeMs: elapsed, errors });
    paintSessions();
    feedback.textContent = m.complete(formatMs(elapsed), errors);
    feedback.className = 'tool-feedback is-ok';
    startBtn.textContent = m.again;
    startBtn.disabled = false;
  }

  function placeDigit(n: number) {
    if (!playing || selected < 0 || given.has(selected)) return;
    if (n === 0) {
      board[selected] = 0;
      paintCells();
      return;
    }
    board[selected] = n;
    if (n !== solution[selected]) {
      errors += 1;
      errorsEl.textContent = String(errors);
      feedback.textContent = m.wrong;
      feedback.className = 'tool-feedback is-bad';
    } else if (remaining() === 0 && board.every((v, i) => v === solution[i])) {
      finish();
      return;
    } else {
      feedback.textContent = m.progress(remaining());
      feedback.className = 'tool-feedback';
    }
    paintCells();
  }

  function clearSelected() {
    placeDigit(0);
  }

  function start() {
    if (playing) {
      cancelAnimationFrame(raf);
      playing = false;
    }
    diff = (diffSelect.value as Diff) || 'easy';
    const gen = generatePuzzle(diff);
    puzzle = gen.puzzle;
    solution = gen.solution;
    board = [...puzzle];
    given = new Set(puzzle.map((v, i) => (v ? i : -1)).filter((i) => i >= 0));
    selected = -1;
    errors = 0;
    errorsEl.textContent = '0';
    timerEl.textContent = '0:00';
    playing = true;
    startedAt = performance.now();
    startBtn.textContent = m.inProgress;
    feedback.textContent = m.prep;
    feedback.className = 'tool-feedback';
    paintCells();
    paintScores();
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(tick);
  }

  startBtn.addEventListener('click', () => start());
  clearBtn.addEventListener('click', () => clearSelected());
  diffSelect.addEventListener('change', () => {
    diff = (diffSelect.value as Diff) || 'easy';
    paintScores();
  });

  function moveSelected(delta: number) {
    if (!playing) return;
    if (selected < 0) selected = 0;
    else selected = (selected + delta + SIZE * SIZE) % (SIZE * SIZE);
    paintCells();
  }

  bindKeys({
    ' ': () => {
      if (!playing) start();
    },
    backspace: () => clearSelected(),
    delete: () => clearSelected(),
    arrowup: () => moveSelected(-SIZE),
    arrowdown: () => moveSelected(SIZE),
    arrowleft: () => moveSelected(-1),
    arrowright: () => moveSelected(1),
    '1': () => placeDigit(1),
    '2': () => placeDigit(2),
    '3': () => placeDigit(3),
    '4': () => placeDigit(4),
    '5': () => placeDigit(5),
    '6': () => placeDigit(6),
    '7': () => placeDigit(7),
    '8': () => placeDigit(8),
    '9': () => placeDigit(9),
    '0': () => clearSelected(),
  });

  buildGrid();
  buildPad();
  paintScores();
  paintSessions();
  start();
}
