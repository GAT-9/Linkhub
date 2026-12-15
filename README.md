# Linkhub

Central de links da USF Vereador Durval Samuel de Souza I e II — acesso rápido aos
sistemas, ferramentas e documentos da unidade. Projeto do PET-Saúde Digital (GAT 9).

Feito com Vite + TypeScript, sem dependências em tempo de execução: as fontes e os
ícones vão junto no build, então a página funciona mesmo em redes com acesso restrito.

## Rodando localmente

```bash
npm install
npm run dev
```

## Gerando o build

```bash
npm run build
```

O resultado fica em `dist/` (caminhos relativos: serve para Netlify, GitHub Pages ou
uma pasta compartilhada).

## Editando os links

Todo o conteúdo fica em [`src/data/links.ts`](src/data/links.ts):

- `UPDATED_AT` — data exibida no topo ("Atualizado em").
- `url: ''` — o cartão aparece como **Em breve** e não é clicável.
- `keywords` — termos extras para a busca (siglas, apelidos).
- Cada seção mostra 4 cartões; com mais de 4, aparece o botão **Ver todos**.

A foto do topo é `public/img/usf-fachada.webp` (provisória, recortada do protótipo):
substitua por uma foto real da unidade, de preferência com pelo menos 1400 px de largura.
