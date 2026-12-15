import { SECTIONS, UPDATED_AT, type LinkItem, type Section } from './data/links';
import { injectIconSprite, type IconName } from './icons';

const sectionsRoot = document.querySelector<HTMLDivElement>('#sections')!;
const searchInput = document.querySelector<HTMLInputElement>('#search-input')!;
const emptyState = document.querySelector<HTMLParagraphElement>('#empty-state')!;
const emptyTerm = document.querySelector<HTMLElement>('#empty-term')!;
const updatedAt = document.querySelector<HTMLTimeElement>('#updated-at')!;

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

function renderSection(section: Section, items: LinkItem[]): string {
  return `
    <section class="section" id="${section.id}" aria-labelledby="title-${section.id}">
      <header class="section__header">
        <h2 class="section__title" id="title-${section.id}">
          ${icon(section.icon, 'icon section__icon')}
          ${escapeHtml(section.title)}
        </h2>
      </header>
      ${items.length ? renderCarousel(section, items) : '<p class="section__empty">Nada aqui por enquanto.</p>'}
    </section>`;
}

/**
 * Fileira de cartões que rola para o lado. As setas só aparecem quando há cartões
 * escondidos naquele lado, e cada clique passa uma "página" inteira de cartões.
 */
function renderCarousel(section: Section, items: LinkItem[]): string {
  const name = escapeHtml(section.title);
  return `
    <div class="carousel">
      <button class="carousel__arrow carousel__arrow--prev" type="button" data-scroll="-1"
        aria-controls="grid-${section.id}" aria-label="Voltar para os links anteriores de ${name}" hidden>
        ${icon('chevron')}
      </button>
      <ul class="grid carousel__track" id="grid-${section.id}">
        ${items.map(renderCard).join('')}
      </ul>
      <button class="carousel__arrow carousel__arrow--next" type="button" data-scroll="1"
        aria-controls="grid-${section.id}" aria-label="Ver os próximos links de ${name}" hidden>
        ${icon('chevron')}
      </button>
    </div>`;
}

function render(): void {
  const term = normalize(searchInput.value);
  const searching = term.length > 0;

  const html = SECTIONS.map((section) => {
    const items = section.items.filter((item) => matches(item, term));
    // Categoria sem resultado some na busca; vazia de verdade continua visível.
    if (!items.length && (searching || section.items.length)) return '';
    return renderSection(section, items);
  }).join('');

  sectionsRoot.innerHTML = html;
  emptyState.hidden = html !== '';
  emptyTerm.textContent = searchInput.value.trim();

  sectionsRoot.querySelectorAll<HTMLUListElement>('.carousel__track').forEach((track) => {
    track.addEventListener('scroll', () => updateArrows(track), { passive: true });
    updateArrows(track);
  });
}

// ---------- fileira com setas ----------

/** Mostra cada seta só se ainda houver cartões escondidos naquele lado. */
function updateArrows(track: HTMLElement): void {
  const carousel = track.parentElement!;
  const prev = carousel.querySelector<HTMLButtonElement>('.carousel__arrow--prev')!;
  const next = carousel.querySelector<HTMLButtonElement>('.carousel__arrow--next')!;
  const maxScroll = track.scrollWidth - track.clientWidth;
  // Folga de 2px por causa de arredondamentos do navegador.
  prev.hidden = track.scrollLeft <= 2;
  next.hidden = track.scrollLeft >= maxScroll - 2;

  // Se a seta clicada sumiu (chegou ao fim), o foco do teclado vai para a outra.
  const active = document.activeElement;
  if (active === prev && prev.hidden && !next.hidden) next.focus();
  if (active === next && next.hidden && !prev.hidden) prev.focus();
}

/** Quanto rolar por clique: todos os cartões que cabem inteiros na tela de uma vez. */
function pageWidth(track: HTMLElement): number {
  const card = track.firstElementChild as HTMLElement | null;
  if (!card) return track.clientWidth;
  const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
  const step = card.offsetWidth + gap;
  const perPage = Math.max(1, Math.floor((track.clientWidth + gap + 1) / step));
  return perPage * step;
}

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

sectionsRoot.addEventListener('click', (event) => {
  const arrow = (event.target as Element).closest<HTMLButtonElement>('[data-scroll]');
  if (!arrow) return;
  const track = arrow.parentElement!.querySelector<HTMLElement>('.carousel__track')!;
  const direction = Number(arrow.dataset.scroll);
  track.scrollBy({
    left: direction * pageWidth(track),
    behavior: reducedMotion.matches ? 'auto' : 'smooth',
  });
});

// A janela mudou de tamanho (ou o celular girou): recalcula quais setas aparecem.
window.addEventListener('resize', () => {
  sectionsRoot.querySelectorAll<HTMLElement>('.carousel__track').forEach(updateArrows);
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
