import type { IconName } from '../icons';

/**
 * ===============================================================
 *  CONTEÚDO DA CENTRAL DE LINKS
 *  Este é o único arquivo que precisa ser editado no dia a dia.
 * ===============================================================
 *
 * - `url` vazia ('')  → o cartão aparece como "Em breve" e não é clicável.
 * - `keywords`        → palavras extras usadas pela busca (siglas, apelidos).
 * - Cada seção é uma fileira (4 cartões por vez no computador); com mais, aparecem setas.
 */

/** Data exibida no topo da página (formato AAAA-MM-DD). */
export const UPDATED_AT = '2026-12-15';

export interface LinkItem {
  title: string;
  description: string;
  url: string;
  icon: IconName;
  /** Cor do ícone do cartão (opcional; padrão é o azul da marca). */
  color?: string;
  keywords?: string[];
}

export interface Section {
  id: string;
  title: string;
  icon: IconName;
  items: LinkItem[];
}

export const SECTIONS: Section[] = [
  {
    id: 'sistemas',
    title: 'Sistemas',
    icon: 'monitor',
    items: [
      {
        title: 'AcolheSUS',
        description: 'Acolhimento e Atendimento',
        url: 'https://triagem-psicossocial.netlify.app/',
        icon: 'heart',
        color: '#E8590C',
        keywords: ['acolhimento', 'recepção'],
      },
      {
        title: 'e-SUS APS',
        description: 'Prontuário Eletrônico',
        url: '', // TODO: endereço do PEC na rede da unidade (ex.: http://IP-DO-SERVIDOR:8080)
        icon: 'cross',
        color: '#1565C0',
        keywords: ['pec', 'prontuário', 'esus', 'cidadão'],
      },
      {
        title: 'DATASUS',
        description: 'Informações em Saúde',
        url: 'https://datasus.saude.gov.br/',
        icon: 'chart',
        color: '#0B4DA2',
        keywords: ['tabnet', 'indicadores', 'dados'],
      },
    ],
  },
  {
    id: 'ferramentas',
    title: 'Ferramentas',
    icon: 'wrench',
    items: [
      {
        title: 'Fluxograma USF',
        description: 'Mapa de Atendimentos',
        url: 'https://fluxograma-usf.netlify.app/',
        icon: 'flow',
        color: '#0B4DA2',
        keywords: ['tuberculose', 'covid', 'arboviroses', 'hanseníase', 'ist', 'hiv', 'toxoplasmose'],
      },
      {
        title: 'USF Digital',
        description: 'Página da Unidade',
        url: 'https://usf-digital.netlify.app/',
        icon: 'globe',
        color: '#0B4DA2',
        keywords: ['landing', 'site', 'unidade', 'apresentação', 'início'],
      },
    ],
  },
  {
    id: 'documentos',
    title: 'Documentos',
    icon: 'file',
    // Vazio por enquanto: a categoria aparece com o aviso "Nada aqui por enquanto".
    items: [],
  },
];
