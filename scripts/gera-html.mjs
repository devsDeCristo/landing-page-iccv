/* Depois do vite build: põe o texto da página e os dados estruturados dentro de cada página do dist,
   para buscadores e IAs que não executam JavaScript. No navegador, o React monta a página por cima. */
import assert from 'node:assert/strict'
import { readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'

const vite = await createServer({
  server: { middlewareMode: true, ws: false },
  appType: 'custom',
  /* cache separado: o build não mexe no do npm run dev que estiver aberto */
  cacheDir: 'node_modules/.vite-html',
})
try {
  const { paginas } = await vite.ssrLoadModule('/src/servidor.jsx')
  for (const { arquivo, html: texto, dados, confere, semJs } of paginas()) {
    const json = JSON.stringify(dados).replaceAll('<', '\\u003c')
    let html = await readFile(`dist/${arquivo}`, 'utf8')
    if (semJs) html = html.replace(/<script type="module".*?<\/script>|<link rel="modulepreload".*?>/g, '')
    for (const [marca, valor] of [
      ['<!--dados-->', `<script type="application/ld+json">${json}</script>`],
      ['<!--pagina-->', texto],
    ]) {
      assert(html.includes(marca), `Falta ${marca} em ${arquivo}`)
      html = html.replace(marca, () => valor)
    }
    for (const trecho of confere) assert(html.includes(trecho), `${arquivo} ficou sem "${trecho}"`)
    await writeFile(`dist/${arquivo}`, html)
  }
} finally {
  await vite.close()
}
