/* ===== TINTA E VOLUME =====
   A textura é desenhada dentro de cada forma, no sistema de coordenadas dela: anda, gira e cresce junto */
export const ladrilho = import.meta.env.SSR
  ? null
  : (() => {
      const N = 256,
        c = document.createElement('canvas')
      c.width = c.height = N
      const x = c.getContext('2d'),
        im = x.createImageData(N, N)
      let s = 77
      const r = () => (s = (s * 16807) % 2147483647) / 2147483647
      for (let i = 0; i < im.data.length; i += 4) {
        const cl = r() > 0.5
        im.data[i] = cl ? 255 : 3
        im.data[i + 1] = cl ? 248 : 22
        im.data[i + 2] = cl ? 224 : 24
        im.data[i + 3] = Math.pow(r(), 3) * (cl ? 58 : 78)
      }
      x.putImageData(im, 0, 0)
      for (let i = 0; i < 190; i++) {
        const X = r() * N,
          Y = r() * N,
          R = 0.5 + Math.pow(r(), 4) * 1.9,
          cl = r() > 0.62
        x.fillStyle = cl ? `rgb(255 248 224/${0.2 + r() * 0.3})` : `rgb(3 22 24/${0.2 + r() * 0.34})`
        ;[-N, 0, N].forEach((a) =>
          [-N, 0, N].forEach((b) => {
            x.beginPath()
            x.ellipse(X + a, Y + b, R, R * 0.65, i, 0, 7)
            x.fill()
          }),
        )
      }
      return c
    })()
/* tinta presa ao ponto ox, oy da forma */
export function grao(x, ox = 0, oy = 0) {
  const m = x.getTransform(),
    e = Math.hypot(m.a, m.b) || 1,
    p = x._grao || (x._grao = x.createPattern(ladrilho, 'repeat')),
    k = (0.62 * Math.min(2, devicePixelRatio || 1)) / e
  p.setTransform(new DOMMatrix([k, 0, 0, k, ox, oy]))
  return p
}
/* volume: chame logo depois do fill, usa o mesmo contorno. A luz vem sempre do alto, à esquerda da tela, mesmo com a forma girada. f: força */
export function corpo(x, cx, cy, r, f = 1, ox = cx, oy = cy) {
  if (!(r > 0)) return
  const m = x.getTransform(),
    e = Math.hypot(m.a, m.b)
  if (e < 1e-4) return
  const cor = x.fillStyle,
    n = m.inverse(),
    lx = (n.a * -0.5 + n.c * -0.62) * e,
    ly = (n.b * -0.5 + n.d * -0.62) * e,
    g = x.createRadialGradient(cx + lx * r, cy + ly * r, r * 0.08, cx + lx * r * 0.7, cy + ly * r * 0.7, r * 1.95)
  g.addColorStop(0, `rgb(255 250 226/${0.26 * f})`)
  g.addColorStop(0.42, 'rgb(120 110 90/0)')
  g.addColorStop(1, `rgb(3 24 30/${0.42 * f})`)
  x.fillStyle = g
  x.fill()
  x.fillStyle = grao(x, ox, oy)
  x.fill()
  x.fillStyle = cor
}
/* pintas do globo: longitude, latitude, tamanho, clara. Giram com o mapa */
export const pintas = (() => {
  let s = 31
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647
  return [...Array(520)].map(() => [(r() * 2 - 1) * Math.PI, Math.asin(r() * 2 - 1), 0.4 + Math.pow(r(), 3) * 1.6, r() > 0.6])
})()
/* o mesmo nos desenhos em SVG: cópias de cada forma, dentro do mesmo grupo, com a luz e a tinta por cima. data-plano: só a tinta */
export function texturiza(raiz) {
  const g = document.getElementById('grao-img')
  if (!g.getAttribute('href')) g.setAttribute('href', ladrilho.toDataURL())
  raiz.querySelectorAll('path,circle,rect,use[href="#e4"]').forEach((o) => {
    if (o.dataset.t || o.closest('defs')) return
    const c = getComputedStyle(o),
      fio = c.stroke !== 'none' && parseFloat(c.strokeWidth) >= 6,
      cheio = c.fill !== 'none'
    if (!fio && !cheio) return
    o.dataset.t = 1
    const pai = o.parentNode,
      fim = o.nextSibling,
      cop = (o.closest('[data-plano]') ? ['grao-svg'] : ['luz-svg', 'grao-svg']).map((u) => {
        const k = o.cloneNode()
        k.style.fill = cheio ? `url(#${u})` : 'none'
        k.style.stroke = fio ? `url(#${u})` : 'none'
        return k
      })
    /* a forma sai e volta junto com as cópias, para as animações começarem no mesmo instante */
    o.remove()
    ;[o, ...cop].forEach((q) => pai.insertBefore(q, fim))
  })
}
