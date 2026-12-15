import type { IconName } from '../icons';

/**
 * ===============================================================
 *  CONTEÚDO DA CENTRAL DE LINKS
 *  Este é o único arquivo que precisa ser editado no dia a dia.
 * ===============================================================
 *
 * - `url` vazia ('')  → o cartão aparece como "Em breve" e não é clicável.
 * - `keywords`        → palavras extras usadas pela busca (siglas, apelidos).
 * - Cada seção mostra até 4 cartões; com mais de 4, aparece o botão "Ver todos".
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
        title: 'NovoSGA',
        description: 'Gestão da Unidade',
        url: '', // TODO: endereço do servidor NovoSGA da unidade
        icon: 'queue',
        color: '#1E88E5',
        keywords: ['fila', 'senha', 'atendimento', 'painel'],
      },
      {
        title: 'AcolheSUS',
        description: 'Acolhimento e Atendimento',
        url: '', // TODO: endereço do AcolheSUS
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
        url: '', // TODO: endereço publicado do projeto Fluxograma-USF
        icon: 'flow',
        color: '#0B4DA2',
        keywords: ['tuberculose', 'covid', 'arboviroses', 'hanseníase', 'ist', 'hiv', 'toxoplasmose'],
      },
      {
        title: 'Central de Links',
        description: 'Atalhos Úteis',
        url: '', // TODO: página de atalhos úteis
        icon: 'link',
        color: '#1E88E5',
        keywords: ['atalhos', 'favoritos'],
      },
      {
        title: 'Microsoft 365',
        description: 'Word, Excel e mais',
        url: 'https://www.microsoft365.com/',
        icon: 'office',
        color: '#D83B01',
        keywords: ['word', 'excel', 'powerpoint', 'outlook', 'office'],
      },
      {
        title: 'Google Workspace',
        description: 'Documentos e Planilhas',
        url: 'https://drive.google.com/',
        icon: 'cloud',
        color: '#1A73E8',
        keywords: ['drive', 'docs', 'planilhas', 'gmail', 'google'],
      },
    ],
  },
  {
    id: 'documentos',
    title: 'Documentos',
    icon: 'file',
    items: [
      {
        title: 'Protocolos Clínicos',
        description: 'Diretrizes e Protocolos',
        url: '', // TODO
        icon: 'file',
        color: '#1565C0',
        keywords: ['diretrizes', 'pcdt'],
      },
      {
        title: 'Manuais e Guias',
        description: 'Orientações Técnicas',
        url: '', // TODO
        icon: 'book',
        color: '#1565C0',
        keywords: ['manual', 'guia', 'tutorial'],
      },
      {
        title: 'Relatórios e Formulários',
        description: 'Modelos e Relatórios',
        url: '', // TODO
        icon: 'clipboard',
        color: '#1565C0',
        keywords: ['modelo', 'formulário', 'ficha'],
      },
      {
        title: 'LGPD',
        description: 'Privacidade e Segurança',
        url: '', // TODO
        icon: 'shield',
        color: '#1565C0',
        keywords: ['privacidade', 'segurança', 'dados pessoais'],
      },
    ],
  },
];
