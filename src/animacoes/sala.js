import { lim, seg, mix } from './comum'
import { corpo, grao } from '../lib/tinta'

const HR = [
  [5, '#1c2b52', '#e8875a'],
  [6.2, '#5f8fb0', '#ffc58a'],
  [9, '#7cc3d6', '#d9f0dc'],
  [13, '#69bdd4', '#c9ecdd'],
  [16.4, '#77b3c6', '#ffe0a3'],
  [17.7, '#5a4a7c', '#ff8f4d'],
  [19, '#1f2450', '#7a4468'],
  [21, '#0a1733', '#1c3352'],
  [24, '#050d20', '#0f2540'],
  [27.4, '#0c1a3a', '#33405f'],
  [29, '#1c2b52', '#e8875a'],
]
const rgb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)),
  mc = (a, b, k) => {
    a = rgb(a)
    b = rgb(b)
    return 'rgb(' + a.map((v, i) => Math.round(mix(v, b[i], k))).join(' ') + ')'
  }
const est = [...Array(70)].map((_, i) => [
  Math.abs(Math.sin(i * 91.7)) % 1,
  Math.abs(Math.sin(i * 47.3)) * 0.6,
  0.5 + Math.abs(Math.sin(i * 13.1)) * 1.2,
  i,
])
/* quem passa pela casa: hora em que chega, quanto fica, lado de onde vem, lado para onde vai, tamanho, cor */
const GENTE = [
    [5, 2.4, -1, 1, 1, 0],
    [6.1, 3, 1, -1, 0.92, 3],
    [7.6, 1.8, -1, -1, 1.05, 1],
    [7.9, 1.8, -1, -1, 0.66, 2],
    [9.4, 2.2, 1, 1, 0.9, 5],
    [11.2, 1.6, -1, 1, 1, 4],
    [12.1, 1.9, 1, -1, 0.94, 0],
    [13.7, 2.4, -1, -1, 1.04, 3],
    [15.2, 1.5, 1, 1, 0.88, 1],
    [16.9, 2.5, -1, 1, 1.02, 5],
    [17.2, 2.5, -1, 1, 0.9, 2],
    [18.6, 2.2, 1, -1, 1, 1],
    [19.5, 1.9, -1, -1, 0.93, 4],
    [20.2, 2.1, 1, 1, 1.05, 0],
    [20.5, 2.1, 1, 1, 0.64, 3],
    [21, 1.5, -1, 1, 0.95, 5],
  ],
  PASSO = 1.35

/* Sala de Oração: desenha o céu, a casa e as pessoas na hora h (5 a 29, em que 24 a 29 é a madrugada). t é o tempo da animação, em segundos.
   empilhado: o painel de texto está embaixo da cena. painel: distância da esquerda até ele, quando está ao lado.
   Devolve a hora em texto, para o relógio da tela. */
export default function desenhaSala(x, W, H, h, t, { empilhado, painel }) {
  x.globalAlpha = 1
  let i = 0
  while (i < HR.length - 2 && h > HR[i + 1][0]) i++
  const k = seg(h, HR[i][0], HR[i + 1][0]),
    g = x.createLinearGradient(0, 0, 0, H * 0.86)
  g.addColorStop(0, mc(HR[i][1], HR[i + 1][1], k))
  g.addColorStop(1, mc(HR[i][2], HR[i + 1][2], k))
  x.fillStyle = g
  x.fillRect(0, 0, W, H)
  x.globalAlpha = 0.45
  x.fillStyle = grao(x)
  x.fillRect(0, 0, W, H)
  x.globalAlpha = 1
  const noite = Math.max(1 - seg(h, 5, 6), seg(h, 18.2, 19.8)),
    /* mob: mesmo limite do CSS em que o painel desce para baixo da cena. Lado a lado, a casa fica no centro do espaço livre à esquerda do painel */ mob =
      empilhado,
    Hh = mob ? 330 : H,
    cs = mob ? W * 0.5 : Math.min(W * 0.25, painel / 2),
    ch = mob ? 272 : H * 0.8,
    S = mob ? 122 : H * 0.36,
    acesa = Math.max(1 - seg(h, 24, 24.7), seg(h, 28.4, 29))
  if (noite > 0)
    est.forEach(([a, b, r, n]) => {
      x.globalAlpha =
        noite * (0.72 + 0.28 * Math.sin(t * (0.35 + (n % 7) * 0.06) + n * 2.4)) * (1 - seg(h, 28, 29) * 0.6) * (h < 6 ? 0.4 : 1)
      x.fillStyle = n % 5 ? '#fff' : '#ffe2bd'
      x.beginPath()
      x.arc(a * W, b * (mob ? 330 : H), r, 0, 7)
      x.fill()
    })
  x.globalAlpha = 1
  const Yb = mob ? 225 : H * 0.74,
    Ya = mob ? 150 : H * 0.6,
    L = mob ? W : W * 0.62,
    p = ((h > 27 ? h - 24 : h) - 5.2) / 12.6,
    fp = Math.max(0, -p, p - 1),
    u = (h - 18.1) / 8.4
  const halo = (X, Y, R, c, a) => {
    if (a <= 0) return
    const l = x.createRadialGradient(X, Y, R * 0.8, X, Y, R * 4)
    l.addColorStop(0, `rgb(${c}/${a})`)
    l.addColorStop(0.35, `rgb(${c}/${a * 0.36})`)
    l.addColorStop(1, `rgb(${c}/0)`)
    x.fillStyle = l
    x.fillRect(X - R * 4, Y - R * 4, R * 8, R * 8)
  }
  const sol = fp < 0.05 && [mix(L * 0.04, L * 0.98, p), Yb - Math.sin(Math.PI * lim(p)) * Ya + fp * Hh * 4, mob ? 26 : H * 0.075],
    lua = u > 0 &&
      u < 1.04 && [
        mix(L * 0.06, L * 0.95, u),
        Yb - Math.sin(Math.PI * Math.min(1, u)) * Ya + Math.max(0, 0.08 - u, u - 0.94) * Hh * 1.2,
        mob ? 20 : H * 0.062,
      ]
  if (sol) halo(...sol, '255 214 140', 0.5 * (1 - fp / 0.05))
  if (lua) halo(...lua, '214 226 240', 0.2 * Math.min(1, u * 12, (1.04 - u) * 12))
  if (sol) {
    const R = sol[2]
    x.save()
    x.translate(sol[0], sol[1])
    x.rotate(t * 0.04)
    x.fillStyle = '#ffb163'
    x.beginPath()
    for (let q = 0; q < 28; q++) {
      const a = (q * Math.PI) / 14,
        r = q % 2 ? R * 1.15 : R * 1.75
      x.lineTo(r * Math.cos(a), r * Math.sin(a))
    }
    x.fill()
    corpo(x, 0, 0, R * 1.5, 0.8)
    x.fillStyle = '#ffe2bd'
    x.beginPath()
    x.arc(0, 0, R, 0, 7)
    x.fill()
    corpo(x, 0, 0, R, 0.6)
    x.restore()
  }
  if (lua) {
    const [X, Y, R] = lua
    x.save()
    x.beginPath()
    x.rect(X - R * 2, Y - R * 2, R * 4, R * 4)
    x.arc(X + R * 0.45, Y - R * 0.22, R * 0.86, 0, 7)
    x.clip('evenodd')
    x.fillStyle = '#f5efd9'
    x.beginPath()
    x.arc(X, Y, R, 0, 7)
    x.fill()
    corpo(x, X, Y, R, 0.7)
    x.restore()
  }
  ;[
    ['#3b8f72', '#0d2a36', 0.0, 0.1],
    ['#0b7a5c', '#08222a', 2.1, 0.06],
    ['#00573f', '#041a1c', 4, 0.0],
  ].forEach(([a, b, f, al]) => {
    x.fillStyle = mc(a, b, noite * 0.86)
    x.beginPath()
    x.moveTo(0, H)
    for (let q = 0; q <= 40; q++) x.lineTo((W * q) / 40, ch - al * Hh - Math.sin((q / 40) * 5.2 + f) * Hh * 0.035 - (al ? Hh * 0.02 : 0))
    x.lineTo(W, H)
    x.fill()
    /* morro: luz na crista, sombra embaixo */
    const y0 = ch - al * Hh - Hh * 0.06,
      lg = x.createLinearGradient(0, y0, 0, y0 + Hh * 0.34)
    lg.addColorStop(0, `rgb(255 244 196/${0.24 - 0.17 * noite})`)
    lg.addColorStop(0.3, 'rgb(120 130 90/0)')
    lg.addColorStop(1, 'rgb(2 18 20/.46)')
    x.fillStyle = lg
    x.fill()
    x.globalAlpha = 0.6
    x.fillStyle = grao(x, al * 900, 0)
    x.fill()
    x.globalAlpha = 1
    x.strokeStyle = `rgb(255 246 214/${0.2 - 0.13 * noite})`
    x.lineWidth = 2
    x.stroke()
  })
  const chao = (X) => ch - Math.sin((X / W) * 5.2 + 4) * Hh * 0.035,
    cy = chao(cs) + S * 0.02
  /* luz da casa */
  const luz = (0.35 + 0.65 * noite) * acesa,
    rg = x.createRadialGradient(cs, cy - S * 0.3, S * 0.05, cs, cy - S * 0.3, S * 1.5)
  rg.addColorStop(0, `rgb(255 186 105/${0.62 * luz})`)
  rg.addColorStop(1, 'rgb(255 186 105/0)')
  x.fillStyle = rg
  x.fillRect(cs - S * 2, cy - S * 2.2, S * 4, S * 4)
  /* sombra no chão, para o lado oposto ao do sol, e o facho de luz que sai pela porta */
  const vira = sol ? Math.max(-1, Math.min(1, (cs - sol[0]) / (S * 2))) * (1 - fp / 0.05) : 0,
    sombra = (X, Y, w, a) => {
      x.fillStyle = `rgb(2 20 18/${a})`
      x.beginPath()
      x.ellipse(X + vira * w * 0.45, Y, w * (1 + Math.abs(vira) * 0.35), w * 0.13, 0, 0, 7)
      x.fill()
    }
  sombra(cs, cy + S * 0.035, S * 0.52, 0.2)
  sombra(cs, cy + S * 0.03, S * 0.44, 0.26)
  if (noite > 0 && acesa > 0) {
    const fx = x.createLinearGradient(0, cy, 0, cy + S * 0.62)
    fx.addColorStop(0, `rgb(255 200 126/${0.5 * noite * acesa})`)
    fx.addColorStop(1, 'rgb(255 200 126/0)')
    x.fillStyle = fx
    x.beginPath()
    x.moveTo(cs - S * 0.09, cy + S * 0.02)
    x.lineTo(cs + S * 0.09, cy + S * 0.02)
    x.lineTo(cs + S * 0.32, cy + S * 0.62)
    x.lineTo(cs - S * 0.32, cy + S * 0.62)
    x.fill()
  }
  x.save()
  x.translate(cs, cy)
  x.scale(S, S)
  x.lineJoin = 'round'
  x.fillStyle = mc('#f1f4e0', '#33505a', noite * 0.8)
  x.beginPath()
  x.rect(-0.42, -0.52, 0.84, 0.54)
  x.fill()
  corpo(x, 0, -0.25, 0.62, 0.8)
  x.fillStyle = 'rgb(3 24 30/.2)'
  x.fillRect(-0.42, -0.48, 0.84, 0.055)
  x.fillStyle = mc('#8f1d18', '#3a1620', noite * 0.7)
  x.beginPath()
  x.moveTo(-0.54, -0.48)
  x.lineTo(0, -0.94)
  x.lineTo(0.54, -0.48)
  x.fill()
  corpo(x, 0, -0.68, 0.55, 0.9)
  x.fillStyle = mc('#f1f4e0', '#ffe2bd', noite)
  x.fillRect(-0.016, -0.8, 0.032, 0.2)
  x.fillRect(-0.066, -0.745, 0.132, 0.032)
  x.fillStyle = mc('#223842', '#ffb163', acesa)
  x.beginPath()
  x.moveTo(-0.09, 0.02)
  x.lineTo(-0.09, -0.24)
  x.arc(0, -0.24, 0.09, Math.PI, 0)
  x.lineTo(0.09, 0.02)
  x.fill()
  ;[-0.27, 0.27].forEach((q) => {
    x.fillStyle = mc('#1d323c', '#ffc983', acesa)
    x.fillRect(q - 0.08, -0.37, 0.16, 0.18)
    x.strokeStyle = mc('#16262e', '#8a4a1c', acesa)
    x.lineWidth = 0.014
    x.strokeRect(q - 0.08, -0.37, 0.16, 0.18)
    x.beginPath()
    x.moveTo(q, -0.37)
    x.lineTo(q, -0.19)
    x.moveTo(q - 0.08, -0.28)
    x.lineTo(q + 0.08, -0.28)
    x.stroke()
  })
  const v = Math.sin(t * 1.7) * 0.6 + Math.sin(t * 2.9 + 1) * 0.4
  x.globalAlpha = acesa
  x.fillStyle = '#fff3d6'
  x.beginPath()
  x.ellipse(v * 0.003, -0.16, 0.022, 0.05 * (1 + 0.05 * v), v * 0.05, 0, 7)
  x.fill()
  x.restore()
  /* gente chegando e saindo, uma hora depois da outra */
  const cor = ['#ffb163', '#7fd3a8', '#ffc53d', '#8fd0dc', '#f1f4e0', '#e79a8a']
  GENTE.forEach(([c, fica, de, para, tam, co]) => {
    const e = seg(h, c, c + PASSO),
      s = seg(h, c + fica, c + fica + PASSO),
      ind = e > 0 && e < 1
    if (!ind && (s <= 0 || s >= 1)) return
    const q = ind ? 1 - e : s,
      X = cs + (ind ? de : para) * q * S * 1.75,
      P = S * 0.15 * tam,
      pe = (q * 24) / tam
    x.save()
    x.globalAlpha = lim(Math.min(q * 7, (1 - q) * 6))
    sombra(X, chao(X) + S * 0.055, P * 0.42, 0.34)
    x.translate(X, chao(X) + S * 0.05 - Math.abs(Math.sin(pe)) * P * 0.05)
    x.rotate(Math.sin(pe) * 0.045)
    x.globalAlpha = lim(Math.min(q * 7, (1 - q) * 6))
    x.fillStyle = mc(cor[co], '#5b6a78', noite * 0.35)
    x.beginPath()
    x.moveTo(-P * 0.33, 0)
    x.lineTo(-P * 0.33, -P * 0.75)
    x.arc(0, -P * 0.75, P * 0.33, Math.PI, 0)
    x.lineTo(P * 0.33, 0)
    x.fill()
    corpo(x, 0, -P * 0.5, P * 0.6)
    x.fillStyle = mc('#f1f4e0', '#c9b79a', noite * 0.6)
    x.beginPath()
    x.arc(0, -P * 1.36, P * 0.23, 0, 7)
    x.fill()
    corpo(x, 0, -P * 1.36, P * 0.23, 0.8)
    x.restore()
  })
  const hh = Math.floor(h) % 24
  return String(hh).padStart(2, '0') + (h % 1 < 0.5 ? ':00' : ':30')
}
