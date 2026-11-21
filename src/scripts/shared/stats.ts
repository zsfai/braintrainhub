import { pageLocaleFromDocument } from '../../i18n/locale-dom';
import { getToolMessages } from '../../i18n/tool-messages';
import { t } from '../../i18n';

function sparklineSvg(values: number[]): string {
  if (values.length < 2) return '';
  const w = 220;
  const h = 48;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = Math.max(1, max - min);
  const pts = values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * (w - 4) + 2;
      const y = h - 4 - ((v - min) / span) * (h - 8);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
  return `<svg class="tool-sparkline" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-hidden="true"><polyline fill="none" stroke="currentColor" stroke-width="2" points="${pts}" /></svg>`;
}

export function renderSessionList(
  container: HTMLElement,
  lines: string[],
  chartValues?: number[],
): void {
  if (!lines.length) {
    container.hidden = true;
    return;
  }
  container.hidden = false;
  container.innerHTML = '';
  const locale = pageLocaleFromDocument();
  const title = document.createElement('p');
  title.className = 'tool-sessions__title';
  title.textContent = getToolMessages(locale).recentSessions;
  container.appendChild(title);

  if (chartValues && chartValues.length >= 2) {
    const wrap = document.createElement('div');
    wrap.className = 'tool-progress';
    const label = document.createElement('p');
    label.className = 'tool-progress__label';
    label.textContent = t(locale).progressTitle;
    wrap.appendChild(label);
    wrap.insertAdjacentHTML('beforeend', sparklineSvg(chartValues));
    container.appendChild(wrap);
  }

  const ul = document.createElement('ul');
  ul.className = 'tool-sessions__list';
  lines.forEach((line) => {
    const li = document.createElement('li');
    li.textContent = line;
    ul.appendChild(li);
  });
  container.appendChild(ul);
}
