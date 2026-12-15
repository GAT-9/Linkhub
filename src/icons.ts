/**
 * Ícones em SVG (traço de 24x24, estilo linha).
 * São injetados uma única vez no <body> como "sprite" e usados com:
 *   <svg class="icon"><use href="#i-NOME" /></svg>
 * Assim nenhum ícone depende de CDN externo, o que é importante
 * em redes com acesso restrito.
 */

const icons = {
  calendar:
    '<rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/><path d="M7.5 13.5h2M11 13.5h2M14.5 13.5h2M7.5 17h2M11 17h2"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.5-4.5"/>',
  external:
    '<path d="M14 4h6v6"/><path d="M20 4 11 13"/><path d="M18 14v4.5A1.5 1.5 0 0 1 16.5 20h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"/>',
  arrow: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
  monitor:
    '<rect x="2.5" y="3.5" width="19" height="13" rx="2"/><path d="M8 20.5h8M12 16.5v4"/>',
  wrench:
    '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9Z"/>',
  file:
    '<path d="M14 2.5H6.5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8Z"/><path d="M14 2.5V8h5.5"/><path d="M8.5 13h7M8.5 17h7M8.5 9h2"/>',
  queue:
    '<circle cx="6" cy="7" r="2.5"/><circle cx="12" cy="7" r="2.5"/><circle cx="18" cy="7" r="2.5"/><path d="M2.5 15.5a3.5 3.5 0 0 1 7 0M8.5 15.5a3.5 3.5 0 0 1 7 0M14.5 15.5a3.5 3.5 0 0 1 7 0"/><path d="M3 20.5h18"/>',
  heart:
    '<path d="M19.5 12.6 12 20l-7.5-7.4a4.8 4.8 0 0 1 6.8-6.8l.7.7.7-.7a4.8 4.8 0 0 1 6.8 6.8Z"/><path d="M8 12h2l1.5-2.5 2 5 1.5-2.5h1.5"/>',
  cross:
    '<path d="M9 3.5h6v5.5h5.5v6H15v5.5H9V15H3.5V9H9Z"/>',
  chart: '<path d="M3.5 3.5v17h17"/><path d="M8 16v-4M12.5 16V8M17 16v-6"/>',
  flow:
    '<rect x="9" y="2.5" width="6" height="5" rx="1.2"/><rect x="2.5" y="16.5" width="6" height="5" rx="1.2"/><rect x="15.5" y="16.5" width="6" height="5" rx="1.2"/><path d="M12 7.5v4.5M5.5 16.5V12h13v4.5"/>',
  link:
    '<path d="M10 13.5a4.5 4.5 0 0 0 6.4.4l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.7 1.7"/><path d="M14 10.5a4.5 4.5 0 0 0-6.4-.4l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.7-1.7"/>',
  office:
    '<path d="M13.5 2.5 4 6v12l9.5 3.5 6.5-2V4.5Z"/><path d="M13.5 2.5v19M4 18l9.5-2.5V8.5L8 10v6"/>',
  cloud:
    '<path d="M7 18.5a4.5 4.5 0 0 1-.6-9 6 6 0 0 1 11.5 1.5h.1a3.75 3.75 0 0 1 0 7.5Z"/>',
  book:
    '<path d="M12 6.5c-1.8-1.6-4.4-2.4-8.5-2.5v14.5c4.1.1 6.7.9 8.5 2.5 1.8-1.6 4.4-2.4 8.5-2.5V4c-4.1.1-6.7.9-8.5 2.5Z"/><path d="M12 6.5V21"/>',
  clipboard:
    '<rect x="4.5" y="4" width="15" height="17.5" rx="2"/><rect x="8.5" y="2.5" width="7" height="3.5" rx="1"/><path d="m8 11 1.3 1.3L11.5 10M8 16.5l1.3 1.3 2.2-2.3M13.5 11.5h3M13.5 17h3"/>',
  shield:
    '<path d="M12 2.5 4.5 5.5v6c0 4.6 3.2 8.6 7.5 10 4.3-1.4 7.5-5.4 7.5-10v-6Z"/><rect x="9" y="11" width="6" height="5" rx="1"/><path d="M10.2 11V9.6a1.8 1.8 0 0 1 3.6 0V11"/>',
} as const;

export type IconName = keyof typeof icons;

export function injectIconSprite(): void {
  const symbols = Object.entries(icons)
    .map(
      ([name, body]) =>
        `<symbol id="i-${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${body}</symbol>`,
    )
    .join('');

  const sprite = document.createElement('div');
  sprite.hidden = true;
  sprite.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg">${symbols}</svg>`;
  document.body.prepend(sprite);
}
