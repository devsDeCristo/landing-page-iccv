import { lim, seg, sai, vv, mola, mix } from './comum'
import { corpo, grao } from '../lib/tinta'

/* 2002: linhas de terra arada viram uma casa, e a casa vira a sigla ICCV */
export const DURACAO = 7.4
export default function desenhaNasce(x, W, H, t) {
  const TI = '#00573f',
    S = Math.min(H * 0.9, W * 0.6),
    N = 15,
    cy = H * 0.5,
    cx = W / 2,
    ab = sai(seg(t, 0, 1.1)),
    jun = vv(seg(t, 3.5, 4.4)),
    vai = vv(seg(t, 4.4, 5.1)),
    calma = 1 - seg(t, 1.2, 2.6) * 0.86
  const cap = Math.min(H * 0.36, W * 0.2),
    fz = cap / 0.7
  x.font = `700 ${fz}px Montserrat,sans-serif`
  const ls = ['C', 'C', 'V'],
    lw = ls.map((l) => x.measureText(l).width),
    wI = cap * 0.5,
    g = cap * 0.13,
    tot = wI + g + lw.reduce((a, b) => a + b, 0),
    x0 = cx - tot / 2,
    yl = H * 0.27
  const e = mix(1, cap / S, vai),
    px = mix(cx, x0 + wI / 2, vai),
    py = mix(cy, yl, vai)
  x.fillStyle = TI
  for (let i = 0; i < N; i++) {
    const u = i / (N - 1) - 0.5,
      L = Math.abs(u) > 0.32 ? 0.5 : 0.205,
      larg = mix(S * (0.12 + 0.88 * ab) * lim(ab * 1.6 - Math.abs(u) * 0.5), S * L, jun) * e,
      h = mix((S / N) * 0.56 * Math.min(1, ab * 1.5), S / (N - 1) + 1, jun) * e,
      y = py + u * S * ab * e * (1 - (1 / N) * jun),
      A = S * 0.017 * calma * (1 - jun)
    if (larg < 1) continue
    x.beginPath()
    const n = 26,
      f = (q) => A * Math.sin(q * 7 + t * 3.4 + i * 0.42)
    for (let q = 0; q <= n; q++) x.lineTo(px - larg / 2 + (larg * q) / n, y - h / 2 + f(q / n))
    for (let q = n; q >= 0; q--) x.lineTo(px - larg / 2 + (larg * q) / n, y + h / 2 + f(q / n))
    x.fill()
    corpo(x, px, py, S * e * 0.62, 0.55, px - larg / 2, y)
  }
  const ca = mola(seg(t, 1.2, 2)) * (1 - vv(seg(t, 3.4, 3.85)))
  if (ca > 0) {
    x.save()
    x.translate(cx, cy + S * 0.02)
    x.scale(ca * S, ca * S)
    x.globalCompositeOperation = 'destination-out'
    x.lineJoin = 'round'
    x.lineWidth = 0.03
    x.beginPath()
    ;[
      [0, -0.38],
      [0.4, -0.05],
      [0.29, -0.05],
      [0.29, 0.33],
      [-0.29, 0.33],
      [-0.29, -0.05],
      [-0.4, -0.05],
    ].forEach((p) => x.lineTo(...p))
    x.closePath()
    x.fill()
    x.stroke()
    x.globalCompositeOperation = 'source-over'
    const lz = sai(seg(t, 1.9, 2.6))
    x.fillStyle = '#e07b2c'
    x.globalAlpha = lz
    x.beginPath()
    x.moveTo(-0.075, 0.33)
    x.lineTo(-0.075, 0.12)
    x.arc(0, 0.12, 0.075, Math.PI, 0)
    x.lineTo(0.075, 0.33)
    x.fill()
    corpo(x, 0, 0.2, 0.16, 0.7)
    x.fillStyle = '#2f9c78'
    ;[-0.19, 0.19].forEach((q) => {
      x.fillRect(q - 0.045, 0.03, 0.09, 0.1)
    })
    x.fillStyle = TI
    x.fillRect(-0.011, -0.25, 0.022, 0.13)
    x.fillRect(-0.042, -0.215, 0.084, 0.022)
    /* o pequeno grupo chegando */
    for (let k = 0; k < 6; k++) {
      const s = mola(seg(t, 2.1 + k * 0.13, 2.6 + k * 0.13)),
        q = (k < 3 ? -1 : 1) * (0.14 + (k % 3) * 0.062)
      x.globalAlpha = 1
      x.fillStyle = ['#e07b2c', '#2f9c78', TI][k % 3]
      x.save()
      x.translate(q + (1 - s) * (k < 3 ? -0.2 : 0.2), 0.33)
      x.scale(Math.max(0, s), Math.max(0, s))
      x.beginPath()
      x.arc(0, -0.1, 0.02, 0, 7)
      x.fill()
      corpo(x, 0, -0.1, 0.02, 0.8)
      x.beginPath()
      x.moveTo(-0.026, 0)
      x.lineTo(-0.026, -0.045)
      x.arc(0, -0.045, 0.026, Math.PI, 0)
      x.lineTo(0.026, 0)
      x.fill()
      corpo(x, 0, -0.035, 0.045)
      x.restore()
    }
    x.restore()
  }
  let X = x0 + wI + g
  x.fillStyle = TI
  x.textBaseline = 'alphabetic'
  ls.forEach((l, i) => {
    const k = sai(seg(t, 4.95 + i * 0.2, 5.55 + i * 0.2))
    if (k > 0) {
      x.save()
      x.beginPath()
      x.rect(X - 4, yl - cap, (lw[i] + 8) * k, cap * 2)
      x.clip()
      const lx = X - (1 - k) * cap * 0.25
      x.fillText(l, lx, yl + cap / 2)
      x.fillStyle = grao(x, lx, yl)
      x.fillText(l, lx, yl + cap / 2)
      x.restore()
    }
    X += lw[i]
  })
  const s2 = seg(t, 5.9, 6.9)
  if (s2 > 0) {
    const f = Math.min(W * 0.066, H * 0.115)
    x.font = `600 ${f}px Montserrat,sans-serif`
    ;['Igreja de Cristo em', 'Cidade Verde'].forEach((tx, l) => {
      let q = cx - x.measureText(tx).width / 2
      ;[...tx].forEach((c, i) => {
        const k = sai(lim(s2 * 2.2 - l * 0.5 - (i / tx.length) * 0.7))
        x.globalAlpha = k
        x.fillStyle = l ? '#b9550f' : TI
        x.fillText(c, q, H * (0.68 + l * 0.16) + (1 - k) * f * 0.7)
        q += x.measureText(c).width
      })
    })
    x.globalAlpha = 1
  }
}
