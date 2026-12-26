/* Linhas orgânicas que respiram no fundo de "Firmados na rocha" */
export default function desenhaLinhas(kx, W, H, t) {
  kx.clearRect(0, 0, W, H)
  kx.strokeStyle = '#f1f4e0'
  const E = Math.min(1, W / 1100) * 0.8 + 0.2
  ;[
    [W * 1.0, H * 0.08, 1],
    [0, H * 0.97, 2.4],
    [W * 0.02, H * 0.02, 4],
  ].forEach(([x, y, f]) => {
    for (let k = 0; k < 4; k++) {
      const R = (90 + k * 62) * E
      kx.lineWidth = (k % 2 ? 3 : 6) * E
      kx.globalAlpha = 0.34 - 0.06 * k
      kx.beginPath()
      for (let a = 0; a <= 6.3; a += 0.07) {
        const r = R * (1 + 0.17 * Math.sin(2 * a + f + t * 0.22) + 0.1 * Math.sin(3 * a - f * 2 + t * 0.31 + k * 0.35))
        const X = x + r * Math.cos(a),
          Y = y + r * Math.sin(a) * 1.12
        a ? kx.lineTo(X, Y) : kx.moveTo(X, Y)
      }
      kx.closePath()
      kx.stroke()
    }
  })
}
