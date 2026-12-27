import { CR, LA, ME, e4, mix, mola, nome, sai, seg, tinta, vv } from './comum'

function mao(x, X, Y, r, ang, esc, cor, ded, pol, lado, borda) {
  if (esc <= 0) return
  x.save()
  x.translate(X, Y)
  x.rotate(ang)
  x.scale(esc * lado, esc)
  const L = [1.72, 1.98, 2.06, 1.86],
    g = r * 0.085 * ded,
    fw = (2 * r - g * 3) / 4
  const forma = () => {
    x.beginPath()
    x.moveTo(-r, r * 1.12)
    x.lineTo(-r, 0)
    x.arc(0, 0, r, Math.PI, 0)
    x.lineTo(r, r * 1.12)
    x.closePath()
    for (let i = 0; i < 4; i++) {
      const a = -r + i * (fw + g),
        c = fw / 2,
        y1 = mix(r * 2, r * L[i], ded)
      x.moveTo(a, r * 0.95)
      x.lineTo(a + fw, r * 0.95)
      x.lineTo(a + fw, y1 - c)
      x.arc(a + c, y1 - c, c, 0, Math.PI)
      x.closePath()
    }
  }
  if (borda) {
    x.globalCompositeOperation = 'destination-out'
    x.lineWidth = r * 0.2
    x.lineJoin = 'round'
    forma()
    x.stroke()
    x.fill()
    x.globalCompositeOperation = 'source-over'
  }
  x.fillStyle = cor
  forma()
  x.fill('nonzero')
  if (pol > 0) {
    x.strokeStyle = cor
    x.lineWidth = r * 0.52
    x.lineCap = 'round'
    x.beginPath()
    x.moveTo(-r * 0.6, r * 0.12)
    x.lineTo(-r * (0.6 + 0.62 * pol), r * (0.12 + 0.78 * pol))
    x.stroke()
  }
  x.restore()
}

/* Fim do site: duas mãos se encontram, erguem-se em louvor e viram a marca com o lema */
export const DURACAO = 9.2
export default function desenhaMaos(x, W, H, t) {
  const r = Math.min(H * 0.155, W * 0.12),
    cx = W / 2,
    cy = H * 0.5,
    D = r / Math.SQRT2,
    q4 = Math.PI / 4
  const en = vv(seg(t, 0.35, 1.5)),
    so = vv(seg(t, 2.9, 3.8)),
    gi = vv(seg(t, 4.7, 5.6)),
    na = mola(seg(t, 0, 0.7)),
    bt = 1 + 0.09 * Math.sin(Math.PI * seg(t, 1.75, 2.1)) + 0.09 * Math.sin(Math.PI * seg(t, 2.25, 2.6))
  if (gi < 1) {
    x.save()
    x.translate(cx, cy)
    x.rotate(gi * Math.PI * 3)
    x.scale((1 - gi * 0.96) * bt, (1 - gi * 0.96) * bt)
    const f = (l) => {
      const X = mix(mix(l * W * 0.2, l * D, en), l * r * 1.95, so),
        Y = mix(mix(-r * 0.2, -D + r * 0.05, en), r * 1.15 + Math.sin(t * 3) * r * 0.05 * so, so),
        a = mix(mix(l * q4 * 2.1, l * q4, en), l * (Math.PI + 0.16 * Math.sin(t * 2.6) * so - 0.12), so)
      return [X, Y, r, a, na]
    }
    const br = seg(t, 3.2, 4.1)
    if (br > 0) {
      const k = sai(br) * (1 - gi)
      for (let i = 0; i < 9; i++) {
        const a = -Math.PI * (0.12 + (0.76 * i) / 8)
        x.strokeStyle = i % 2 ? LA : '#ffd9a8'
        x.lineWidth = r * 0.11
        x.lineCap = 'round'
        x.globalAlpha = k
        const o = 0.12 * Math.sin(t * 4 + i)
        x.beginPath()
        x.moveTo(r * (1.15 + o) * Math.cos(a), -r * 1.1 + r * (1.15 + o) * Math.sin(a))
        x.lineTo(r * (1.15 + 0.6 * k + o) * Math.cos(a), -r * 1.1 + r * (1.15 + 0.6 * k + o) * Math.sin(a))
        x.stroke()
      }
      x.globalAlpha = 1
      e4(x, 0, -r * 1.1, r * 0.8 * mola(br), LA, t * 0.5)
    }
    const ded = mix(seg(t, 0.5, 1.4), 1, so),
      pol = seg(t, 3.2, 3.8)
    mao(x, ...f(-1), LA, ded, pol, 1, false)
    mao(x, ...f(1), ME, ded, pol, -1, so < 0.35)
    const im = seg(t, 1.5, 2.2)
    if (im > 0 && im < 1)
      for (let i = 0; i < 10; i++) {
        const a = (i * Math.PI) / 5 + 0.3
        x.globalAlpha = 1 - im
        x.strokeStyle = CR
        x.lineWidth = r * 0.09
        x.lineCap = 'round'
        x.beginPath()
        const u = r * (2.1 + 0.9 * sai(im))
        x.moveTo(u * Math.cos(a), u * Math.sin(a))
        x.lineTo((u + r * 0.4 * (1 - im)) * Math.cos(a), (u + r * 0.4 * (1 - im)) * Math.sin(a))
        x.stroke()
      }
    x.globalAlpha = 1
    x.restore()
  }
  const hs = Math.min(H * 0.68, (W * 0.92) / 2.86),
    sw = hs * 0.658,
    hw = hs * 0.5,
    nw = (1600 / 404) * hw,
    tot = sw + hs * 0.17 + nw,
    x0 = cx - tot / 2,
    sb = tinta('logo-simbolo', CR),
    ks = mola(seg(t, 5.45, 6.15)),
    mv = vv(seg(t, 6.15, 6.85))
  const on = seg(t, 5.4, 6.3)
  if (on > 0 && on < 1) {
    x.strokeStyle = LA
    x.lineWidth = 3 * (1 - on) + 0.5
    x.globalAlpha = 1 - on
    x.beginPath()
    x.arc(cx, cy, hs * (0.2 + 0.75 * sai(on)), 0, 7)
    x.stroke()
    x.globalAlpha = 1
  }
  if (sb && ks > 0) {
    const X = mix(cx, x0 + sw / 2, mv)
    x.save()
    x.translate(X, cy)
    x.scale(ks, ks)
    x.rotate((1 - seg(t, 5.45, 6.15)) * -1.2)
    x.drawImage(sb, -sw / 2, -hs / 2, sw, hs)
    x.restore()
  }
  const nx = x0 + sw + hs * 0.17,
    ny = cy - hs * 0.384
  nome(x, nx, ny, hw, t, 6.55, 2)
  const ke = seg(t, 7.6, 8.8)
  if (ke > 0) {
    const tx = 'Aprender servindo, ir amando'
    let f = hs * 0.36
    x.font = `400 ${f}px "Ms Madi",cursive`
    let w = x.measureText(tx).width
    f *= Math.min(nw / w, 1.6)
    x.font = `400 ${f}px "Ms Madi",cursive`
    w = x.measureText(tx).width
    const by = cy + hs * 0.287
    x.save()
    x.beginPath()
    x.rect(nx - f * 0.4, by - f * 1.4, (w + f * 0.9) * vv(ke) * 1, f * 2.4)
    x.clip()
    x.fillStyle = LA
    x.textBaseline = 'alphabetic'
    x.fillText(tx, nx, by)
    x.restore()
    if (ke < 1) e4(x, nx + (w + f * 0.2) * vv(ke), by - f * 0.25, f * 0.3, CR, t * 5)
  }
}
