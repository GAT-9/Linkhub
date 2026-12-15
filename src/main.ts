import '@fontsource/merriweather/latin-900.css';
import '@fontsource/nunito-sans/latin-400.css';
import '@fontsource/nunito-sans/latin-600.css';
import '@fontsource/nunito-sans/latin-700.css';
import '@fontsource/nunito-sans/latin-800.css';
import './style.css';

import { SECTIONS, UPDATED_AT, type LinkItem, type Section } from './data/links';
import { injectIconSprite, type IconName } from './icons';

/** Quantos cartões cada seção mostra antes do "Ver todos". */
const VISIBLE_PER_SECTION = 4;

const sectionsRoot = document.querySelector<HTMLDivElement>('#sections')!;
const searchInput = document.querySelector<HTMLInputElement>('#search-input')!;
const emptyState = document.querySelector<HTMLParagraphElement>('#empty-state')!;
const emptyTerm = document.querySelector<HTMLElement>('#empty-term')!;
const updatedAt = document.querySelector<HTMLTimeElement>('#updated-at')!;

/** Seções que o usuário expandiu com "Ver todos". */
const expanded = new Set<string>();

// ---------- utilitários ----------

/** Minúsculas e sem acentos: "Prontuário" e "prontuario" passam a ser iguais. */
function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
}

function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!,
  );
}

function icon(name: IconName, className = 'icon'): string {
  return `<svg class="${className}" aria-hidden="true"><use href="#i-${name}" /></svg>`;
}

function matches(item: LinkItem, term: string): boolean {
  if (!term) return true;
  const haystack = normalize(
    [item.title, item.description, ...(item.keywords ?? [])].join(' '),
  );
  // Todas as palavras digitadas precisam aparecer (em qualquer ordem).
  return term.split(/\s+/).every((word) => haystack.includes(word));
}

function formatDate(iso: string): string {
  const [year, month, day] = iso.split('-');
  return `${day}/${month}/${year}`;
}

// ---------- renderização ----------

function renderCard(item: LinkItem): string {
  const iconHtml = `<span class="card__icon" style="color:${item.color ?? 'var(--blue-700)'}">${icon(item.icon)}</span>`;
  const text = `
    <span class="card__text">
      <span class="card__title">${escapeHtml(item.title)}</span>
      <span class="card__desc">${escapeHtml(item.description)}</span>
      ${item.url ? '' : '<span class="card__badge">Em breve</span>'}
    </span>`;

  if (!item.url) {
    return `
      <li>
        <div class="card card--soon" aria-disabled="true" title="Link ainda não configurado">
          ${iconHtml}${text}
        </div>
      </li>`;
  }

  return `
    <li>
      <a class="card" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
        ${iconHtml}${text}
        ${icon('external', 'icon card__external')}
        <span class="sr-only">(abre em nova aba)</span>
      </a>
    </li>`;
}

function renderSection(section: Section, items: LinkItem[], searching: boolean): string {
  const isExpanded = searching || expanded.has(section.id);
  const visible = isExpanded ? items : items.slice(0, VISIBLE_PER_SECTION);
  const hasMore = !searching && items.length > VISIBLE_PER_SECTION;

  const toggle = hasMore
    ? `<button class="section__more" type="button" data-toggle="${section.id}" aria-expanded="${isExpanded}" aria-controls="grid-${section.id}">
         ${isExpanded ? 'Ver menos' : 'Ver todos'} ${icon('arrow')}
       </button>`
    : '';

  return `
    <section class="section" id="${section.id}" aria-labelledby="title-${section.id}">
      <header class="section__header">
        <h2 class="section__title" id="title-${section.id}">
          ${icon(section.icon, 'icon section__icon')}
          ${escapeHtml(section.title)}
        </h2>
        ${toggle}
      </header>
      <ul class="grid" id="grid-${section.id}">
        ${visible.map(renderCard).join('')}
      </ul>
    </section>`;
}

function render(): void {
  const term = normalize(searchInput.value);
  const searching = term.length > 0;

  const html = SECTIONS.map((section) => {
    const items = section.items.filter((item) => matches(item, term));
    return items.length ? renderSection(section, items, searching) : '';
  }).join('');

  sectionsRoot.innerHTML = html;
  emptyState.hidden = html !== '';
  emptyTerm.textContent = searchInput.value.trim();
}

// ---------- eventos ----------

sectionsRoot.addEventListener('click', (event) => {
  const button = (event.target as Element).closest<HTMLButtonElement>('[data-toggle]');
  if (!button) return;
  const id = button.dataset.toggle!;
  if (expanded.has(id)) expanded.delete(id);
  else expanded.add(id);
  render();
  document.querySelector<HTMLButtonElement>(`[data-toggle="${id}"]`)?.focus();
});

searchInput.addEventListener('input', render);

searchInput.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    searchInput.value = '';
    render();
  }
});

// Atalho: "/" foca a busca (como em muitos sites), exceto se já estiver digitando.
document.addEventListener('keydown', (event) => {
  const target = event.target as HTMLElement;
  const typing = target.closest('input, textarea, [contenteditable="true"]');
  if (event.key === '/' && !typing) {
    event.preventDefault();
    searchInput.focus();
  }
});

// ---------- início ----------

injectIconSprite();
updatedAt.dateTime = UPDATED_AT;
updatedAt.textContent = formatDate(UPDATED_AT);
render();
