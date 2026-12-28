import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/* BASE: caminho do site quando ele não fica na raiz do domínio.
   Exemplo para o GitHub Pages: BASE=/landing-page-iccv/ npm run build */
export default defineConfig({
  base: process.env.BASE || '/',
  plugins: [react()],
  build: { rolldownOptions: { input: ['index.html', 'visite.html', 'no-que-cremos.html'] } },
})
