import { e4, lim, mix, seg } from './comum'

/* Cores do céu ao longo do dia: [hora, alto, horizonte] */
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

/* Sala de Oração: desenha o céu, a casa e as pessoas na hora h (5 a 24). t é o tempo da animação, em segundos.
   Devolve a hora em texto, para o relógio da tela. */
export default function desenhaSala(x, W, H, h, t) {
  let i = 0
  while (i < HR.length - 2 && h > HR[i + 1][0]) i++
  const k = seg(h, HR[i][0], HR[i + 1][0]),
    g = x.createLinearGradient(0, 0, 0, H * 0.86)
  g.addColorStop(0, mc(HR[i][1], HR[i + 1][1], k))
  g.addColorStop(1, mc(HR[i][2], HR[i + 1][2], k))
  x.fillStyle = g
  x.fillRect(0, 0, W, H)
  const noite = Math.max(1 - seg(h, 5, 6), seg(h, 18.2, 19.8)),
    mob = W < 700,
    Hh = mob ? 330 : H,
    cs = mob ? W * 0.5 : W * 0.25,
    ch = mob ? 272 : H * 0.8,
    S = mob ? 122 : H * 0.36
  if (noite > 0)
    est.forEach(([a, b, r, n]) => {
      x.globalAlpha = noite * (0.45 + 0.55 * Math.abs(Math.sin(t * 1.3 + n)))
      n % 9
        ? ((x.fillStyle = '#fff'), x.beginPath(), x.arc(a * W, b * (mob ? 330 : H), r, 0, 7), x.fill())
        : e4(x, a * W, b * (mob ? 330 : H), r * 4, '#ffe2bd')
    })
  x.globalAlpha = 1
  const Yb = mob ? 225 : H * 0.74,
    Ya = mob ? 150 : H * 0.6,
    L = mob ? W : W * 0.62,
    p = (h - 5.2) / 12.6
  if (p > -0.05 && p < 1.06) {
    const X = mix(L * 0.04, L * 0.98, p),
      Y = Yb - Math.sin(Math.PI * lim(p)) * Ya
    x.save()
    x.translate(X, Y)
    x.rotate(t * 0.12)
    const R = mob ? 26 : H * 0.075
    x.fillStyle = 'rgb(255 214 140/.25)'
    x.beginPath()
    x.arc(0, 0, R * 2.3, 0, 7)
    x.fill()
    x.fillStyle = '#ffb163'
    x.beginPath()
    for (let q = 0; q < 28; q++) {
      const a = (q * Math.PI) / 14,
        r = q % 2 ? R * 1.15 : R * 1.75
      x.lineTo(r * Math.cos(a), r * Math.sin(a))
    }
    x.fill()
    x.fillStyle = '#ffe2bd'
    x.beginPath()
    x.arc(0, 0, R, 0, 7)
    x.fill()
    x.restore()
  }
  const u = (h - 18.1) / 8.4
  if (u > 0) {
    const X = mix(L * 0.06, L * 0.95, u),
      Y = Yb - Math.sin(Math.PI * u) * Ya,
      R = mob ? 20 : H * 0.062
    x.fillStyle = '#f5efd9'
    x.beginPath()
    x.arc(X, Y, R, 0, 7)
    x.fill()
    x.fillStyle = mc(HR[i][1], HR[i + 1][1], k)
    x.beginPath()
    x.arc(X + R * 0.45, Y - R * 0.22, R * 0.86, 0, 7)
    x.fill()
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
  })
  const chao = (X) => ch - Math.sin((X / W) * 5.2 + 4) * Hh * 0.035,
    cy = chao(cs) + S * 0.02
  /* luz da casa */
  const luz = 0.35 + 0.65 * noite,
    rg = x.createRadialGradient(cs, cy - S * 0.3, S * 0.05, cs, cy - S * 0.3, S * (1.5 + 0.05 * Math.sin(t * 3)))
  rg.addColorStop(0, `rgb(255 186 105/${0.62 * luz})`)
  rg.addColorStop(1, 'rgb(255 186 105/0)')
  x.fillStyle = rg
  x.fillRect(cs - S * 2, cy - S * 2.2, S * 4, S * 4)
  x.save()
  x.translate(cs, cy)
  x.scale(S, S)
  x.lineJoin = 'round'
  x.fillStyle = mc('#f1f4e0', '#33505a', noite * 0.8)
  x.fillRect(-0.42, -0.52, 0.84, 0.54)
  x.fillStyle = mc('#8f1d18', '#3a1620', noite * 0.7)
  x.beginPath()
  x.moveTo(-0.54, -0.48)
  x.lineTo(0, -0.94)
  x.lineTo(0.54, -0.48)
  x.fill()
  x.fillStyle = mc('#f1f4e0', '#ffe2bd', noite)
  x.fillRect(-0.016, -0.8, 0.032, 0.2)
  x.fillRect(-0.066, -0.745, 0.132, 0.032)
  const ch2 = 1 + 0.05 * Math.sin(t * 7) + 0.03 * Math.sin(t * 13)
  x.fillStyle = '#ffb163'
  x.beginPath()
  x.moveTo(-0.09, 0.02)
  x.lineTo(-0.09, -0.24)
  x.arc(0, -0.24, 0.09, Math.PI, 0)
  x.lineTo(0.09, 0.02)
  x.fill()
  ;[-0.27, 0.27].forEach((q) => {
    x.fillStyle = '#ffc983'
    x.fillRect(q - 0.08, -0.37, 0.16, 0.18)
    x.strokeStyle = '#8a4a1c'
    x.lineWidth = 0.014
    x.strokeRect(q - 0.08, -0.37, 0.16, 0.18)
    x.beginPath()
    x.moveTo(q, -0.37)
    x.lineTo(q, -0.19)
    x.moveTo(q - 0.08, -0.28)
    x.lineTo(q + 0.08, -0.28)
    x.stroke()
  })
  x.fillStyle = '#fff3d6'
  x.beginPath()
  x.ellipse(0, -0.16, 0.022, 0.05 * ch2, 0, 0, 7)
  x.fill()
  x.restore()
  /* gente chegando e saindo, uma hora depois da outra */
  const cor = ['#ffb163', '#7fd3a8', '#ffc53d', '#8fd0dc', '#f1f4e0', '#e79a8a']
  for (let n = 0; n < 17; n++) {
    const c = 5 + n * 1.1,
      e = seg(h, c, c + 0.95),
      s = seg(h, c + 2.1, c + 3.1)
    if ((e <= 0 || e >= 1) && (s <= 0 || s >= 1)) continue
    const ind = e > 0 && e < 1,
      la = n % 2 ? 1 : -1,
      q = ind ? 1 - e : s,
      X = cs + (ind ? la : -la) * q * S * 1.75,
      a = lim(Math.min(q * 7, (1 - q) * 6)),
      P = S * 0.15,
      Y = chao(X) + S * 0.05 - Math.abs(Math.sin(q * 26)) * P * 0.12
    x.globalAlpha = a
    x.fillStyle = cor[n % 6]
    x.beginPath()
    x.moveTo(X - P * 0.33, Y)
    x.lineTo(X - P * 0.33, Y - P * 0.75)
    x.arc(X, Y - P * 0.75, P * 0.33, Math.PI, 0)
    x.lineTo(X + P * 0.33, Y)
    x.fill()
    x.fillStyle = mc('#f1f4e0', '#c9b79a', noite * 0.6)
    x.beginPath()
    x.arc(X, Y - P * 1.36, P * 0.23, 0, 7)
    x.fill()
  }
  x.globalAlpha = 1
  const hh = Math.floor(h) % 24,
    mm = Math.floor((h % 1) * 6) * 10
  return String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0')
}
