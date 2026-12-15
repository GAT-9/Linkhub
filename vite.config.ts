import { defineConfig } from 'vite';

export default defineConfig({
  // Caminhos relativos: o build funciona no Netlify, no GitHub Pages
  // ou aberto a partir de uma pasta compartilhada na rede da unidade.
  base: './',
});
