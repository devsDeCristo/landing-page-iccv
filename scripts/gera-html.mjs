/* Depois do vite build: põe o texto da página e os dados estruturados dentro de dist/index.html,
   para buscadores e IAs que não executam JavaScript. No navegador, o React monta a página por cima. */
import assert from 'node:assert/strict'
import { readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'

const arquivo = 'dist/index.html'
const vite = await createServer({
  server: { middlewareMode: true, ws: false },
  appType: 'custom',
  /* cache separado: o build não mexe no do npm run dev que estiver aberto */
  cacheDir: 'node_modules/.vite-html',
})
try {
  const { pagina, dados } = await vite.ssrLoadModule('/src/servidor.jsx')
  const json = JSON.stringify(dados()).replaceAll('<', '\\u003c')
  let html = await readFile(arquivo, 'utf8')
  for (const [marca, valor] of [
    ['<!--dados-->', `<script type="application/ld+json">${json}</script>`],
    ['<!--pagina-->', pagina()],
  ]) {
    assert(html.includes(marca), `Falta ${marca} no index.html`)
    html = html.replace(marca, () => valor)
  }
  for (const texto of ['Rua Pitangueira, 70', 'Escola Bíblica Dominical', 'Conexão', 'Pastor Kleber'])
    assert(html.includes(texto), `O HTML gerado ficou sem "${texto}"`)
  await writeFile(arquivo, html)
} finally {
  await vite.close()
}
