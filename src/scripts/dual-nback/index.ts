import { loadJson, updateBest, type ScoreBoard } from '../shared/storage';
import { appendSession, formatSessionTime, loadSessions } from '../shared/sessionLog';
import { bindKeys } from '../shared/keyboard';
import { renderSessionList } from '../shared/stats';
import { pageLocaleFromDocument } from '../../i18n/locale-dom';
import { getDualNBackMessages } from '../../i18n/dual-nback-messages';

const LETTERS = 'ABCDEFGHJKLMNPRSTU';
const POSITIONS = [0, 1, 2, 3, 4, 5, 6, 7, 8];
const TOOL_KEY = 'dual-nback';
const STIM_MS = 2800;
const ISI_MS = 600;

type Trial = {
  pos: number;
  letter: string;
  posMatch: boolean;
  letterMatch: boolean;
};

function randomLetter() {
  return LETTERS[Math.floor(Math.random() * LETTERS.length)];
}

function randomPos(exclude?: number) {
  let p: number;
  do {
    p = POSITIONS[Math.floor(Math.random() * POSITIONS.length)];
  } while (exclude != null && p === exclude && Math.random() < 0.85);
  return p;
}

function generateBlock(n: number, count: number, matchRate = 0.3): Trial[] {
  const trials: Trial[] = [];
  for (let i = 0; i < count; i++) {
    if (i < n) {
      trials.push({
        pos: randomPos(),
        letter: randomLetter(),
        posMatch: false,
        letterMatch: false,
      });
      continue;
    }
    const prev = trials[i - n];
    const wantPos = Math.random() < matchRate;
    const wantLet = Math.random() < matchRate;
    const pos = wantPos ? prev.pos : randomPos(prev.pos);
    let letter: string;
    if (wantLet) letter = prev.letter;
    else {
      do {
        letter = randomLetter();
      } while (letter === prev.letter);
    }
    trials.push({
      pos,
      letter,
      posMatch: pos === prev.pos,
      letterMatch: letter === prev.letter,
    });
  }
  return trials;
}

export function initDualNBack(root: HTMLElement): void {
  const m = getDualNBackMessages(pageLocaleFromDocument());
  const grid = root.querySelector<HTMLElement>('[data-grid]')!;
  const letterEl = root.querySelector<HTMLElement>('[data-letter]')!;
  const feedback = root.querySelector<HTMLElement>('[data-feedback]')!;
  const roundEl = root.querySelector<HTMLElement>('[data-round]')!;
  const scoreEl = root.querySelector<HTMLElement>('[data-score]')!;
  const detailEl = root.querySelector<HTMLElement>('[data-detail]')!;
  const bestEl = root.querySelector<HTMLElement>('[data-best]')!;
  const sessionsEl = root.querySelector<HTMLElement>('[data-sessions]')!;
  const startBtn = root.querySelector<HTMLButtonElement>('[data-start]')!;
  const posBtn = root.querySelector<HTMLButtonElement>('[data-pos]')!;
  const letBtn = root.querySelector<HTMLButtonElement>('[data-letter-btn]')!;
  const nSelect = root.querySelector<HTMLSelectElement>('[data-n]')!;
  const lenSelect = root.querySelector<HTMLSelectElement>('[data-len]')!;
  const cells = Array.from(root.querySelectorAll<HTMLElement>('[data-cell]'));

  let n = 2;
  let trials: Trial[] = [];
  let index = -1;
  let correct = 0;
  let answered = 0;
  let posHits = 0;
  let letHits = 0;
  let misses = 0;
  let falseAlarms = 0;
  let running = false;
  let answeredThisTrial = false;
  let userPos = false;
  let userLet = false;
  let timers: number[] = [];

  function clearTimers() {
    timers.forEach(clearTimeout);
    timers = [];
  }

  function storageKey() {
    return `bth:dual-nback:${n}`;
  }

  function paintBest() {
    const board = loadJson<ScoreBoard>(storageKey(), {});
    bestEl.textContent = board.best != null ? `${Math.round(board.best)}%` : '—';
  }

  function paintSessions() {
    const lines = loadSessions(TOOL_KEY).map((s) => {
      const acc = s.metrics.accuracy as number;
      const nn = s.metrics.n as number;
      return `${formatSessionTime(s.at)} · Dual ${nn}-Back ${acc}%`;
    });
    const values = loadSessions(TOOL_KEY)
      .map((s) => Number(s.metrics.accuracy))
      .filter((v) => Number.isFinite(v))
      .reverse();
    if (sessionsEl) renderSessionList(sessionsEl, lines, values);
  }

  function clearGrid() {
    cells.forEach((c) => c.classList.remove('is-active'));
    letterEl.textContent = '·';
  }

  function showTrial(trial: Trial) {
    clearGrid();
    cells[trial.pos]?.classList.add('is-active');
    letterEl.textContent = trial.letter;
  }

  function setControls(enabled: boolean) {
    posBtn.disabled = !enabled;
    letBtn.disabled = !enabled;
  }

  function finish() {
    running = false;
    clearTimers();
    setControls(false);
    clearGrid();
    const accuracy = answered ? (correct / answered) * 100 : 0;
    updateBest(storageKey(), accuracy, 'max');
    paintBest();
    appendSession(TOOL_KEY, { n, accuracy, posHits, letHits, misses, falseAlarms });
    paintSessions();
    letterEl.textContent = '✓';
    detailEl.textContent = m.detail(posHits, letHits, misses, falseAlarms);
    feedback.textContent = m.finish(accuracy, correct, answered);
    feedback.className = 'tool-feedback is-ok';
    startBtn.textContent = m.again;
    startBtn.disabled = false;
  }

  function scoreTrial() {
    if (!running || index < n || answeredThisTrial) return;
    answeredThisTrial = true;
    setControls(false);
    const trial = trials[index];
    answered += 1;

    const posOk = userPos === trial.posMatch;
    const letOk = userLet === trial.letterMatch;
    const ok = posOk && letOk;

    if (trial.posMatch && userPos) posHits += 1;
    if (trial.letterMatch && userLet) letHits += 1;
    if (trial.posMatch && !userPos) misses += 1;
    if (trial.letterMatch && !userLet) misses += 1;
    if (!trial.posMatch && userPos) falseAlarms += 1;
    if (!trial.letterMatch && userLet) falseAlarms += 1;

    if (ok) {
      correct += 1;
      feedback.textContent = m.correct;
      feedback.className = 'tool-feedback is-ok';
    } else {
      feedback.textContent = userPos || userLet ? m.wrong : m.timeout;
      feedback.className = 'tool-feedback is-bad';
    }
    scoreEl.textContent = `${correct}/${answered}`;
  }

  function nextTrial() {
    index += 1;
    if (index >= trials.length) {
      finish();
      return;
    }
    const trial = trials[index];
    showTrial(trial);
    roundEl.textContent = `${Math.max(0, index - n + 1)} / ${trials.length - n}`;
    answeredThisTrial = false;
    userPos = false;
    userLet = false;
    posBtn.classList.remove('is-selected');
    letBtn.classList.remove('is-selected');
    const answerable = index >= n;
    setControls(false);
    feedback.textContent = answerable ? m.prompt : m.warmup(index, n);
    feedback.className = 'tool-feedback';

    timers.push(
      window.setTimeout(() => {
        if (!running) return;
        if (answerable) setControls(true);
      }, 100),
    );

    timers.push(
      window.setTimeout(() => {
        if (!running) return;
        if (answerable && !answeredThisTrial) scoreTrial();
        clearGrid();
        timers.push(window.setTimeout(nextTrial, ISI_MS));
      }, STIM_MS),
    );
  }

  function togglePos() {
    if (posBtn.disabled || answeredThisTrial) return;
    userPos = !userPos;
    posBtn.classList.toggle('is-selected', userPos);
  }

  function toggleLet() {
    if (letBtn.disabled || answeredThisTrial) return;
    userLet = !userLet;
    letBtn.classList.toggle('is-selected', userLet);
  }

  function start() {
    if (running) return;
    clearTimers();
    n = Number(nSelect.value) || 2;
    const len = Number(lenSelect?.value) || 20;
    trials = generateBlock(n, len + n, 0.3);
    index = -1;
    correct = 0;
    answered = 0;
    posHits = 0;
    letHits = 0;
    misses = 0;
    falseAlarms = 0;
    running = true;
    scoreEl.textContent = '0/0';
    detailEl.textContent = '';
    startBtn.textContent = m.running;
    startBtn.disabled = true;
    paintBest();
    nextTrial();
  }

  posBtn.addEventListener('click', togglePos);
  letBtn.addEventListener('click', toggleLet);
  startBtn.addEventListener('click', start);
  nSelect.addEventListener('change', paintBest);

  bindKeys({
    a: togglePos,
    l: toggleLet,
  });

  setControls(false);
  paintBest();
  paintSessions();
  clearGrid();
  feedback.textContent = m.intro;
  void grid;
}
