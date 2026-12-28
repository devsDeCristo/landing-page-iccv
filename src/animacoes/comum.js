import { imagem } from '../lib/caminhos'

/* Curvas e contas usadas em todas as animações.
   lim: limita entre 0 e 1. seg: quanto do trecho [a, b] já passou. sai e vv: suavizações. mola: passa do ponto e volta. mix: mistura dois valores. */
export const lim = (k) => Math.max(0, Math.min(1, k)),
  seg = (t, a, b) => lim((t - a) / (b - a)),
  sai = (k) => 1 - Math.pow(1 - k, 3),
  vv = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2),
  mola = (k) => (k <= 0 ? 0 : 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2)),
  mix = (a, b, k) => a + (b - a) * k

/* creme, laranja, menta e verde da identidade */
export const CR = '#f1f4e0',
  LA = '#ffb163',
  ME = '#7fd3a8',
  ES = '#0b8468'

/* Cortes que seguem as letras da logo, medidos em pixels do arquivo (altura 404) */
export const C2 = [0, 148, 210, 372, 543, 704, 835, 992, 1126, 1277, 1443, 1600]
export const C1 = [0, 201, 414, 491, 669, 925, 1248, 1445, 1600]

/* Peças da logo, carregadas uma vez */
export const figs = {}
const pecas = ['logo-l1', 'logo-l2', 'logo-globo', 'logo-ic', 'logo-cruz', 'logo-simbolo']
for (const n of import.meta.env.SSR ? [] : pecas) {
  const i = new Image()
  i.src = imagem(n + '.png')
  figs[n] = i
}

/* Devolve a peça pintada de uma cor só, ou null enquanto a imagem não chegou */
const tintas = {}
export function tinta(n, cor) {
  const i = figs[n],
    k = n + cor
  if (tintas[k]) return tintas[k]
  if (!i.complete || !i.naturalWidth) return null
  const c = document.createElement('canvas')
  c.width = i.naturalWidth
  c.height = i.naturalHeight
  const x = c.getContext('2d')
  x.drawImage(i, 0, 0)
  x.globalCompositeOperation = 'source-in'
  x.fillStyle = cor
  x.fillRect(0, 0, c.width, c.height)
  tintas[k] = c
  return c
}

/* Estrela de quatro pontas */
export const e4 = (x, X, Y, s, cor, r = 0) => {
  if (s <= 0) return
  x.save()
  x.translate(X, Y)
  x.rotate(r)
  x.scale(s, s)
  x.fillStyle = cor
  x.beginPath()
  x.moveTo(0, -1)
  x.quadraticCurveTo(0.13, -0.13, 1, 0)
  x.quadraticCurveTo(0.13, 0.13, 0, 1)
  x.quadraticCurveTo(-0.13, 0.13, -1, 0)
  x.quadraticCurveTo(-0.13, -0.13, 0, -1)
  x.fill()
  x.restore()
}

/* nome da igreja, letra por letra. modo 1: máquina de escrever, centrado. modo 2: letras sobem, alinhado à esquerda */
export function nome(x, X, Y, h, t, ini, modo) {
  const a = tinta('logo-l1', CR),
    b = tinta('logo-l2', CR)
  if (!a || !b) return 0
  const u = h / 404,
    w = 1600 * u,
    x0 = modo === 1 ? X - w / 2 : X,
    s = a.height / 404
  if (modo === 1) {
    const n1 = Math.floor(seg(t, ini, ini + 0.7) * 8 + 0.001),
      BR = 'NO BRASIL',
      nb =
        t < ini + 2.4 ? Math.floor(seg(t, ini + 0.75, ini + 1.4) * 9 + 0.001) : 9 - Math.floor(seg(t, ini + 2.4, ini + 2.85) * 9 + 0.001),
      n2 = Math.floor(seg(t, ini + 3.05, ini + 3.85) * 11 + 0.001)
    let cu = 0,
      l2 = nb > 0 || n2 > 0 || t >= ini + 0.75
    if (n1) {
      const c = C1[n1]
      x.drawImage(a, 0, 0, c * s, a.height, x0, Y, c * u, h)
      cu = c * u
    }
    if (!n1) return w
    if (nb > 0 && !n2) {
      x.font = `800 ${(151 * u) / 0.7}px Montserrat,sans-serif`
      x.fillStyle = LA
      x.textBaseline = 'alphabetic'
      const tx = BR.slice(0, nb),
        xb = x0 + (C1[8] * u - x.measureText(BR).width) / 2
      x.fillText(tx, xb, Y + 355 * u)
      cu = xb - x0 + x.measureText(tx).width
    } else if (n2) {
      const c = C2[n2]
      x.drawImage(b, 0, 0, c * s, b.height, x0, Y, c * u, h)
      cu = c * u
    } else if (l2) cu = 0
    if (t < ini + 4.2 && (t % 0.5 < 0.3 || (nb > 0 && nb < 9) || (n2 > 0 && n2 < 11))) {
      x.fillStyle = LA
      x.fillRect(x0 + cu + 5, Y + (l2 ? 200 : 20) * u, 2.5, (l2 ? 160 : 150) * u)
    }
    return w
  }
  ;[
    [a, C1, 0],
    [b, C2, 0.12],
  ].forEach(([im, C, at]) => {
    for (let i = 0; i < C.length - 1; i++) {
      const k = mola(seg(t, ini + at + i * 0.055, ini + at + i * 0.055 + 0.5))
      if (k <= 0) continue
      const l = C[i + 1] - C[i],
        yy = im === a ? 0 : 0.46,
        hh = im === a ? 0.46 : 0.54
      x.save()
      x.beginPath()
      x.rect(x0 + C[i] * u - 1, Y + h * yy, l * u + 2, h * hh)
      x.clip()
      x.globalAlpha = lim(k * 1.5)
      x.drawImage(im, C[i] * s, 0, l * s, im.height, x0 + C[i] * u, Y + (1 - k) * h * 0.5, l * u, h)
      x.restore()
    }
  })
  return w
}
