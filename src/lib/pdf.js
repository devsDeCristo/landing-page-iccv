import { pontos } from '../dados/confissao'
import { baixaArquivo, copia } from './ambiente'

/* A biblioteca de PDF só é baixada quando alguém pede um arquivo */
let biblioteca
export const preparaPdf = () => (biblioteca ??= import('jspdf').then((m) => m.jsPDF))

/* Monta o PDF dos pontos pedidos. Com mais de um, ganha capa */
function montaPdf(JsPDF, ids) {
  const d = new JsPDF({ unit: 'mm', format: 'a4' }),
    W = 210,
    M = 24,
    L = W - 2 * M
  let y
  const verde = () => d.setTextColor(0, 107, 84),
    escuro = () => d.setTextColor(3, 41, 21)
  const bloco = (t, tam, est, fam, cor, antes, x = M, l = L) => {
    d.setFont(fam, est)
    d.setFontSize(tam)
    cor()
    y += antes
    const h = tam * 0.52
    d.splitTextToSize(t, l).forEach((q) => {
      if (y > 272) {
        d.addPage()
        y = 26
        d.setFont(fam, est)
        d.setFontSize(tam)
        cor()
      }
      d.text(q, x, y)
      y += h
    })
  }
  const topo = () => {
    d.setFillColor(0, 107, 84)
    d.rect(0, 0, W, 20, 'F')
    d.setFillColor(255, 177, 99)
    d.rect(0, 20, W, 1.6, 'F')
    d.setTextColor(241, 244, 224)
    d.setFont('helvetica', 'bold')
    d.setFontSize(10)
    d.text('IGREJA DE CRISTO CIDADE VERDE', M, 12.5)
    d.setFont('helvetica', 'normal')
    d.text('Firmados na rocha', W - M, 12.5, { align: 'right' })
  }
  if (ids.length > 1) {
    d.setFillColor(3, 41, 21)
    d.rect(0, 0, W, 297, 'F')
    for (let k = 0; k < 14; k++) {
      const a = (Math.PI * 2 * k) / 14,
        c = k ? [0, 107, 84] : [255, 177, 99]
      d.setFillColor(...c)
      const p = (r, o) => [105 + r * Math.sin(a + o), 105 - r * Math.cos(a + o)]
      const [x1, y1] = p(22, 0),
        [x2, y2] = p(42, 0.17),
        [x3, y3] = p(62, 0),
        [x4, y4] = p(42, -0.17)
      d.triangle(x1, y1, x2, y2, x3, y3, 'F')
      d.triangle(x1, y1, x4, y4, x3, y3, 'F')
    }
    d.setFillColor(241, 244, 224)
    d.circle(105, 105, 19, 'F')
    d.setFillColor(0, 107, 84)
    d.rect(103, 93, 4, 24, 'F')
    d.rect(97, 99, 16, 4, 'F')
    d.setTextColor(241, 244, 224)
    d.setFont('times', 'normal')
    d.setFontSize(42)
    d.text('Firmados na rocha', 105, 200, { align: 'center' })
    d.setFont('helvetica', 'normal')
    d.setFontSize(13)
    d.text('Os 14 pontos da Confissão de Fé', 105, 213, { align: 'center' })
    d.text('da Igreja de Cristo no Brasil', 105, 220, { align: 'center' })
    d.setTextColor(255, 177, 99)
    d.text('Igreja de Cristo Cidade Verde', 105, 262, { align: 'center' })
    d.addPage()
  }
  ids.forEach((i, k) => {
    if (k) d.addPage()
    topo()
    y = 42
    const p0 = pontos[i]
    bloco(i + 1 + '. ' + p0.titulo, 25, 'normal', 'times', verde, 0)
    bloco(p0.resumo, 11.5, 'bold', 'helvetica', escuro, 3)
    p0.paragrafos.forEach((p, n) => {
      bloco(p, 11.5, 'normal', 'helvetica', escuro, 5)
      if (n === 1) {
        const y0 = y + 5
        bloco(p0.versiculo.texto, 14, 'italic', 'times', () => d.setTextColor(143, 29, 24), 9, M + 7, L - 7)
        bloco(p0.versiculo.referencia, 10.5, 'bold', 'helvetica', verde, 1, M + 7, L - 7)
        d.setFillColor(255, 177, 99)
        if (y > y0) d.rect(M, y0 - 1, 1.4, y - y0 - 2, 'F')
        y += 1
      }
    })
    bloco('Para a vida', 14, 'italic', 'times', verde, 8)
    bloco(p0.paraVida, 11.5, 'normal', 'helvetica', escuro, 1)
    bloco('Textos bíblicos: ' + p0.referencias, 10, 'bold', 'helvetica', verde, 6)
  })
  const n = d.getNumberOfPages()
  for (let q = ids.length > 1 ? 2 : 1; q <= n; q++) {
    d.setPage(q)
    d.setFont('helvetica', 'normal')
    d.setFontSize(8)
    d.setTextColor(90, 110, 100)
    d.text('Adaptado da Confissão de Fé e dos comentários do Pastor Otoniel Marcelino de Medeiros.', M, 286)
    d.text(String(q), W - M, 286, { align: 'right' })
  }
  return d
}

const emTexto = (ids) =>
  ids
    .map((i) => {
      const p = pontos[i]
      return `${i + 1}. ${p.titulo}\n\n${p.resumo}\n\n${p.paragrafos.join('\n\n')}\n\n"${p.versiculo.texto}" (${p.versiculo.referencia})\n\nPara a vida: ${p.paraVida}\n\nTextos bíblicos: ${p.referencias}`
    })
    .join('\n\n\n')

/* Baixa o PDF e devolve a mensagem para mostrar na tela */
export async function baixaPontos(ids, nome) {
  try {
    baixaArquivo(montaPdf(await preparaPdf(), ids).output('blob'), nome)
    return 'PDF baixado.'
  } catch {
    return (await copia(emTexto(ids)))
      ? 'O PDF não está disponível aqui. Copiamos o texto para você colar onde quiser.'
      : 'Não foi possível baixar aqui. Tente abrir o site no computador.'
  }
}

export const todosOsPontos = pontos.map((_, i) => i)
