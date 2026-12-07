import bank from '../../data/kakuro-lite-puzzles.json';
import { updateBest, loadJson, type ScoreBoard } from '../shared/storage';
import { appendSession, formatSessionTime, loadSessions } from '../shared/sessionLog';
import { bindKeys } from '../shared/keyboard';
import { renderSessionList } from '../shared/stats';
import { pageLocaleFromDocument } from '../../i18n/locale-dom';
import { getToolMessages } from '../../i18n/tool-messages';

const TOOL_KEY = 'kakuro';
type Diff = 'easy' | 'medium' | 'hard';
type Cell = 'B' | 0 | { d: number; a: number };

type Puzzle = {
  id: string;
  width: number;
  height: number;
  cells: Cell[][];
  solution: (number | null)[][];
};

const BANK = bank as Record<Diff, Puzzle[]>;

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

export function initKakuro(root: HTMLElement) {
  const locale = pageLocaleFromDocument();
  const m = getToolMessages(locale).kakuro;
  const uiBest = root.ownerDocument?.defaultView ? undefined : undefined;
  void uiBest;

  const diffSelect = root.querySelector<HTMLSelectElement>('[data-diff]')!;
  const startBtn = root.querySelector<HTMLButtonElement>('[data-start]')!;
  const clearBtn = root.querySelector<HTMLButtonElement>('[data-clear]')!;
  const timerEl = root.querySelector<HTMLElement>('[data-timer]')!;
  const errorsEl = root.querySelector<HTMLElement>('[data-errors]')!;
  const bestEl = root.querySelector<HTMLElement>('[data-best]')!;
  const lastEl = root.querySelector<HTMLElement>('[data-last]')!;
  const grid = root.querySelector<HTMLElement>('[data-grid]')!;
  const pad = root.querySelector<HTMLElement>('[data-pad]')!;
  const feedback = root.querySelector<HTMLElement>('[data-feedback]')!;
  const sessionsEl = root.querySelector<HTMLElement>('[data-sessions]')!;

  let diff: Diff = 'easy';
  let puzzle: Puzzle | null = null;
  let values: number[] = [];
  let selected = -1;
  let playing = false;
  let errors = 0;
  let startedAt = 0;
  let raf = 0;
  const usedIds: Record<Diff, Set<string>> = {
    easy: new Set(),
    medium: new Set(),
    hard: new Set(),
  };

  function idx(r: number, c: number) {
    return r * (puzzle?.width ?? 0) + c;
  }

  function cellAt(i: number): Cell {
    if (!puzzle) return 'B';
    const r = Math.floor(i / puzzle.width);
    const c = i % puzzle.width;
    return puzzle.cells[r]![c]!;
  }

  function isWhite(i: number) {
    return cellAt(i) === 0;
  }

  function remaining() {
    if (!puzzle) return 0;
    let n = 0;
    for (let i = 0; i < values.length; i++) {
      if (isWhite(i) && values[i] === 0) n += 1;
    }
    return n;
  }

  function paintScores() {
    const scores = loadJson<ScoreBoard>(`bth:kakuro:${diff}`, {});
    bestEl.textContent = scores.best != null ? formatMs(scores.best) : '—';
    lastEl.textContent = scores.last != null ? formatMs(scores.last) : '—';
  }

  function paintSessions() {
    const rows = loadSessions(TOOL_KEY)
      .slice(0, 8)
      .map((s) => {
        const d = typeof s.diff === 'string' ? s.diff : '';
        const t = typeof s.timeMs === 'number' ? formatMs(s.timeMs) : '—';
        const e = typeof s.errors === 'number' ? s.errors : 0;
        return `${formatSessionTime(s.at)} · ${d} · ${t} · err ${e}`;
      });
    renderSessionList(sessionsEl, rows, getToolMessages(locale).recentSessions);
  }

  function tick() {
    if (!playing) return;
    timerEl.textContent = formatMs(performance.now() - startedAt);
    raf = requestAnimationFrame(tick);
  }

  function paintCells() {
    if (!puzzle) return;
    const buttons = grid.querySelectorAll<HTMLButtonElement>('.kakuro-cell');
    buttons.forEach((btn, i) => {
      const cell = cellAt(i);
      btn.className = 'kakuro-cell';
      btn.disabled = true;
      btn.innerHTML = '';
      if (cell === 'B') {
        btn.classList.add('is-block');
        return;
      }
      if (typeof cell === 'object') {
        btn.classList.add('is-clue');
        const down = cell.d ? `<span class="kakuro-clue__down">${cell.d}</span>` : '';
        const across = cell.a ? `<span class="kakuro-clue__across">${cell.a}</span>` : '';
        btn.innerHTML = `<span class="kakuro-clue">${down}${across}</span>`;
        return;
      }
      btn.disabled = !playing;
      btn.classList.add('is-white');
      const v = values[i] ?? 0;
      btn.textContent = v ? String(v) : '';
      if (i === selected) btn.classList.add('is-selected');
      if (v && puzzle.solution) {
        const r = Math.floor(i / puzzle.width);
        const c = i % puzzle.width;
        if (v !== puzzle.solution[r]![c]) btn.classList.add('is-conflict');
      }
    });
  }

  function buildGrid() {
    if (!puzzle) return;
    grid.innerHTML = '';
    grid.style.setProperty('--kakuro-cols', String(puzzle.width));
    const total = puzzle.width * puzzle.height;
    for (let i = 0; i < total; i++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'kakuro-cell';
      btn.addEventListener('click', () => {
        if (!playing || !isWhite(i)) return;
        selected = i;
        paintCells();
      });
      grid.appendChild(btn);
    }
    paintCells();
  }

  function buildPad() {
    pad.innerHTML = '';
    for (let n = 1; n <= 9; n++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'kakuro-pad__btn';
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
    updateBest(`bth:kakuro:${diff}`, elapsed, 'min');
    paintScores();
    appendSession(TOOL_KEY, { diff, timeMs: elapsed, errors });
    paintSessions();
    feedback.textContent = m.complete(formatMs(elapsed), errors);
    feedback.className = 'tool-feedback is-ok';
    startBtn.textContent = m.again;
    startBtn.disabled = false;
  }

  function placeDigit(n: number) {
    if (!playing || !puzzle || selected < 0 || !isWhite(selected)) return;
    if (n === 0) {
      values[selected] = 0;
      paintCells();
      return;
    }
    values[selected] = n;
    const r = Math.floor(selected / puzzle.width);
    const c = selected % puzzle.width;
    const expect = puzzle.solution[r]![c];
    if (n !== expect) {
      errors += 1;
      errorsEl.textContent = String(errors);
      feedback.textContent = m.wrong;
      feedback.className = 'tool-feedback is-bad';
    } else if (remaining() === 0) {
      let ok = true;
      for (let i = 0; i < values.length; i++) {
        if (!isWhite(i)) continue;
        const rr = Math.floor(i / puzzle.width);
        const cc = i % puzzle.width;
        if (values[i] !== puzzle.solution[rr]![cc]) {
          ok = false;
          break;
        }
      }
      if (ok) {
        finish();
        return;
      }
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
    const p = pickPuzzle(diff, usedIds[diff]);
    usedIds[diff].add(p.id);
    if (usedIds[diff].size >= (BANK[diff]?.length ?? 0)) usedIds[diff].clear();
    puzzle = p;
    values = Array(p.width * p.height).fill(0);
    selected = -1;
    errors = 0;
    errorsEl.textContent = '0';
    timerEl.textContent = '0:00';
    playing = true;
    startedAt = performance.now();
    startBtn.textContent = m.inProgress;
    feedback.textContent = m.prep;
    feedback.className = 'tool-feedback';
    buildGrid();
    paintScores();
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(tick);
  }

  function moveSelected(dr: number, dc: number) {
    if (!playing || !puzzle) return;
    if (selected < 0) {
      selected = values.findIndex((_, i) => isWhite(i));
      paintCells();
      return;
    }
    let r = Math.floor(selected / puzzle.width) + dr;
    let c = (selected % puzzle.width) + dc;
    for (let n = 0; n < puzzle.width * puzzle.height; n++) {
      if (r < 0) r = puzzle.height - 1;
      if (c < 0) c = puzzle.width - 1;
      if (r >= puzzle.height) r = 0;
      if (c >= puzzle.width) c = 0;
      const i = idx(r, c);
      if (isWhite(i)) {
        selected = i;
        paintCells();
        return;
      }
      r += dr;
      c += dc;
    }
  }

  startBtn.addEventListener('click', () => start());
  clearBtn.addEventListener('click', () => clearSelected());
  diffSelect.addEventListener('change', () => {
    diff = (diffSelect.value as Diff) || 'easy';
    paintScores();
  });

  bindKeys({
    ' ': () => {
      if (!playing) start();
    },
    backspace: () => clearSelected(),
    delete: () => clearSelected(),
    arrowup: () => moveSelected(-1, 0),
    arrowdown: () => moveSelected(1, 0),
    arrowleft: () => moveSelected(0, -1),
    arrowright: () => moveSelected(0, 1),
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

  buildPad();
  paintScores();
  paintSessions();
  feedback.textContent = m.idle;
  start();
}
