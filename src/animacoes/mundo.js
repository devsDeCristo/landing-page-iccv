import { CR, LA, ME, lim, seg, sai, vv, mola, mix, tinta, nome } from './comum'
import { corpo, grao, pintas } from '../lib/tinta'

/* Contorno simplificado dos continentes, em graus [longitude, latitude] */
const TERRA = [
  [
    [-180, -85],
    [-143, -85],
    [-154, -84],
    [-153, -82],
    [-157, -81],
    [-146, -80],
    [-158, -77],
    [-145, -75],
    [-69, -73],
    [-67, -67],
    [-58, -63],
    [-66, -68],
    [-61, -74],
    [-77, -77],
    [-74, -78],
    [-78, -78],
    [-77, -80],
    [-58, -83],
    [-43, -82],
    [-29, -80],
    [-36, -78],
    [-20, -76],
    [-10, -71],
    [39, -70],
    [55, -66],
    [69, -68],
    [68, -72],
    [70, -72],
    [88, -66],
    [120, -67],
    [135, -65],
    [171, -72],
    [164, -76],
    [167, -79],
    [160, -81],
    [178, -84],
  ],
  [
    [144, -14],
    [153, -26],
    [149, -38],
    [141, -38],
    [138, -34],
    [137, -35],
    [138, -33],
    [136, -35],
    [131, -31],
    [117, -35],
    [115, -29],
    [114, -22],
    [121, -20],
    [126, -14],
    [130, -15],
    [132, -11],
    [136, -12],
    [135, -15],
    [140, -18],
    [142, -11],
  ],
  [
    [134, -1],
    [135, -3],
    [138, -2],
    [145, -4],
    [151, -10],
    [145, -8],
    [138, -8],
    [138, -5],
    [131, -1],
  ],
  [
    [118, 2],
    [115, -4],
    [110, -3],
    [110, 2],
    [117, 7],
    [119, 5],
  ],
  [
    [-180, 69],
    [-170, 66],
    [-173, 64],
    [-179, 66],
    [180, 65],
    [177, 65],
    [179, 62],
    [164, 60],
    [162, 55],
    [157, 51],
    [156, 57],
    [164, 63],
    [157, 61],
    [155, 59],
    [142, 59],
    [135, 55],
    [141, 52],
    [138, 46],
    [128, 40],
    [129, 35],
    [126, 34],
    [125, 40],
    [121, 39],
    [122, 41],
    [118, 39],
    [122, 37],
    [119, 35],
    [122, 28],
    [116, 23],
    [106, 20],
    [109, 13],
    [105, 9],
    [100, 13],
    [99, 9],
    [104, 1],
    [98, 8],
    [97, 17],
    [94, 16],
    [91, 23],
    [80, 16],
    [78, 8],
    [73, 21],
    [70, 21],
    [66, 25],
    [57, 26],
    [48, 30],
    [52, 24],
    [56, 26],
    [60, 22],
    [55, 17],
    [43, 13],
    [35, 30],
    [34, 28],
    [32, 30],
    [43, 12],
    [51, 11],
    [39, -5],
    [40, -16],
    [35, -20],
    [35, -24],
    [26, -34],
    [18, -34],
    [12, -18],
    [13, -9],
    [9, -1],
    [10, 3],
    [7, 4],
    [3, 6],
    [-8, 4],
    [-17, 12],
    [-17, 22],
    [-9, 33],
    [-6, 36],
    [10, 37],
    [10, 34],
    [19, 30],
    [22, 33],
    [34, 31],
    [36, 37],
    [28, 37],
    [26, 39],
    [42, 42],
    [37, 45],
    [39, 47],
    [34, 44],
    [31, 47],
    [28, 43],
    [29, 41],
    [23, 40],
    [24, 38],
    [22, 36],
    [20, 42],
    [13, 46],
    [13, 44],
    [18, 40],
    [16, 38],
    [9, 44],
    [3, 43],
    [-2, 37],
    [-9, 37],
    [-9, 43],
    [-1, 44],
    [-5, 49],
    [8, 54],
    [9, 57],
    [11, 58],
    [11, 54],
    [20, 54],
    [22, 57],
    [24, 57],
    [23, 59],
    [29, 60],
    [21, 61],
    [22, 63],
    [25, 65],
    [24, 66],
    [18, 63],
    [19, 60],
    [16, 56],
    [13, 55],
    [10, 59],
    [6, 59],
    [5, 62],
    [19, 70],
    [28, 71],
    [40, 68],
    [40, 66],
    [33, 67],
    [37, 64],
    [44, 66],
    [43, 69],
    [46, 67],
    [61, 70],
    [69, 68],
    [67, 71],
    [70, 73],
    [73, 72],
    [72, 66],
    [75, 68],
    [73, 71],
    [75, 73],
    [81, 72],
    [81, 74],
    [104, 78],
    [114, 76],
    [109, 74],
    [127, 74],
    [131, 71],
    [140, 73],
    [161, 69],
    [179, 69],
  ],
  [
    [-91, 69],
    [-87, 67],
    [-86, 70],
    [-83, 70],
    [-81, 68],
    [-93, 62],
    [-95, 59],
    [-92, 57],
    [-82, 55],
    [-80, 51],
    [-80, 55],
    [-77, 57],
    [-78, 62],
    [-74, 62],
    [-68, 58],
    [-65, 60],
    [-56, 52],
    [-66, 50],
    [-71, 47],
    [-65, 49],
    [-64, 46],
    [-60, 46],
    [-65, 44],
    [-64, 45],
    [-67, 45],
    [-76, 37],
    [-76, 39],
    [-76, 36],
    [-81, 31],
    [-80, 25],
    [-84, 30],
    [-97, 28],
    [-96, 19],
    [-92, 19],
    [-87, 22],
    [-89, 16],
    [-83, 15],
    [-84, 11],
    [-81, 9],
    [-77, 9],
    [-72, 12],
    [-72, 9],
    [-70, 12],
    [-62, 11],
    [-57, 6],
    [-51, 4],
    [-50, 0],
    [-40, -3],
    [-35, -7],
    [-41, -22],
    [-48, -25],
    [-54, -34],
    [-58, -34],
    [-57, -37],
    [-65, -41],
    [-63, -43],
    [-67, -46],
    [-66, -47],
    [-69, -51],
    [-68, -52],
    [-71, -54],
    [-75, -52],
    [-70, -20],
    [-81, -6],
    [-81, -1],
    [-77, 4],
    [-78, 8],
    [-81, 7],
    [-87, 13],
    [-103, 18],
    [-114, 32],
    [-109, 23],
    [-112, 25],
    [-124, 40],
    [-125, 48],
    [-123, 47],
    [-123, 49],
    [-134, 58],
    [-147, 61],
    [-152, 59],
    [-151, 61],
    [-165, 54],
    [-157, 59],
    [-162, 59],
    [-166, 61],
    [-161, 65],
    [-168, 66],
    [-162, 66],
    [-167, 68],
    [-157, 71],
    [-109, 67],
    [-96, 67],
    [-94, 69],
    [-96, 70],
    [-95, 72],
  ],
  [
    [-68, 83],
    [-62, 82],
    [-77, 79],
    [-75, 79],
    [-80, 77],
    [-78, 77],
    [-89, 76],
    [-88, 78],
    [-85, 78],
    [-88, 78],
    [-85, 79],
    [-87, 80],
    [-82, 80],
    [-92, 82],
  ],
  [
    [-27, 84],
    [-21, 83],
    [-31, 82],
    [-12, 81],
    [-20, 80],
    [-18, 80],
    [-20, 79],
    [-18, 77],
    [-22, 77],
    [-19, 74],
    [-25, 72],
    [-22, 71],
    [-26, 70],
    [-22, 70],
    [-40, 65],
    [-43, 60],
    [-46, 61],
    [-54, 66],
    [-51, 70],
    [-55, 70],
    [-51, 71],
    [-56, 72],
    [-57, 75],
    [-73, 78],
    [-60, 82],
  ],
].map((p) => {
  const o = []
  p.forEach((a, i) => {
    const b = p[(i + 1) % p.length],
      n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 7))
    for (let k = 0; k < n; k++) o.push([(mix(a[0], b[0], k / n) * Math.PI) / 180, (mix(a[1], b[1], k / n) * Math.PI) / 180])
  })
  return o
})
const orto = (l, f, l0, f0) => {
  const c = Math.cos(f),
    d = Math.cos(l - l0)
  return [c * Math.sin(l - l0), -(Math.cos(f0) * Math.sin(f) - Math.sin(f0) * c * d), Math.sin(f0) * Math.sin(f) + Math.cos(f0) * c * d]
}

/* Firmados: o globo gira até o Brasil, as pessoas dão as mãos e a logo sai dele */
export const DURACAO = 11.6
export default function desenhaMundo(x, W, H, t) {
  const hs = Math.min(H * 0.68, W * 0.9),
    q = hs / 1067,
    sx = W / 2 - 350 * q,
    sy = H * 0.02,
    m = vv(seg(t, 5.5, 6.4)),
    R0 = Math.min(W * 0.27, H * 0.3),
    X = mix(W / 2, sx + 274.5 * q, m),
    Y = mix(H * 0.6, sy + 332 * q, m),
    R = mix(R0, 274 * q, m) * mix(0.6, 1, mola(seg(t, 0, 0.9))),
    l0 = (mix(175, -43, sai(seg(t, 0.1, 4.6))) * Math.PI) / 180,
    f0 = (-9 * Math.PI) / 180
  const some = 1 - seg(t, 6, 6.6),
    rec = vv(seg(t, 4.9, 5.5)),
    pe = [-66, -33, 0, 33, 66],
    cor = [LA, ME, '#ffc53d', '#8fd0dc', LA],
    p = R0 * 0.31
  /* pessoas brotando do globo, de mãos dadas */
  if (rec < 1) {
    const r1 = R + p * 0.8,
      k = rec > 0.35 ? 0 : vv(seg(t, 2.5, 3.5))
    if (k > 0) {
      x.strokeStyle = CR
      x.lineWidth = Math.max(2, R * 0.028)
      x.lineCap = 'round'
      for (let i = 0; i < 4; i++) {
        const a = ((pe[i] - 90) * Math.PI) / 180,
          b = ((pe[i + 1] - 90) * Math.PI) / 180,
          mm = (a + b) / 2,
          rb = R + p * 0.42,
          P = (u) => {
            const v = 1 - u
            return [
              X + v * v * r1 * Math.cos(a) + 2 * u * v * rb * Math.cos(mm) + u * u * r1 * Math.cos(b),
              Y + v * v * r1 * Math.sin(a) + 2 * u * v * rb * Math.sin(mm) + u * u * r1 * Math.sin(b),
            ]
          }
        x.beginPath()
        for (let e = 0; e <= 10; e++) x.lineTo(...P((k * 0.5 * e) / 10))
        x.stroke()
        x.beginPath()
        for (let e = 0; e <= 10; e++) x.lineTo(...P(1 - (k * 0.5 * e) / 10))
        x.stroke()
      }
    }
    ;[2, 1, 3, 0, 4].forEach((i, o) => {
      const s = mola(seg(t, 1.2 + o * 0.22, 1.9 + o * 0.22)) - rec
      if (s <= 0) return
      x.save()
      x.translate(X, Y)
      x.rotate((pe[i] * Math.PI) / 180 + Math.sin(t * 2.2 + i) * 0.025 * (1 - rec))
      x.translate(0, -R - p * 0.3 + p * 1.9 * (1 - s))
      x.scale(1, [0.93, 1.05, 0.99, 1.08, 0.88][i])
      x.fillStyle = cor[i]
      x.beginPath()
      x.moveTo(-p * 0.46, p * 0.3)
      x.lineTo(-p * 0.46, -p * 0.3)
      x.arc(0, -p * 0.3, p * 0.46, Math.PI, 0)
      x.lineTo(p * 0.46, p * 0.3)
      x.fill()
      corpo(x, 0, -p * 0.1, p * 0.7)
      x.fillStyle = CR
      x.beginPath()
      x.arc(0, -p * 1.17, p * 0.31, 0, 7)
      x.fill()
      corpo(x, 0, -p * 1.17, p * 0.31, 0.8)
      x.restore()
    })
  }
  /* IC desce de trás do globo */
  const ic = tinta('logo-ic', CR),
    ki = sai(seg(t, 6.5, 7.4))
  if (ic && ki > 0) {
    x.save()
    if (ki < 1) {
      x.beginPath()
      x.rect(0, Y, W, H)
      x.moveTo(X + R, Y)
      x.arc(X, Y, R, 0, Math.PI)
      x.clip('evenodd')
    }
    x.globalAlpha = lim(ki * 3)
    x.drawImage(ic, sx, sy - (1 - ki) * 430 * q, 702 * q, 1067 * q)
    x.restore()
  }
  /* globo desenhado */
  if (some > 0) {
    x.save()
    x.globalAlpha = some
    x.lineWidth = Math.max(2, R * 0.035)
    x.strokeStyle = CR
    const tr = sai(seg(t, 0, 1))
    x.fillStyle = `rgb(9 58 62/${tr})`
    x.beginPath()
    x.arc(X, Y, R, 0, 7)
    x.fill()
    x.save()
    x.beginPath()
    x.arc(X, Y, R, 0, 7)
    x.clip()
    x.globalAlpha = some * seg(t, 0.3, 1)
    x.lineJoin = 'round'
    TERRA.forEach((P) => {
      let v = 0
      const Q = P.map((a) => {
        const o = orto(a[0], a[1], l0, f0)
        if (o[2] > 0) {
          v = 1
          return o
        }
        const n = Math.hypot(o[0], o[1]) || 1
        return [(o[0] / n) * 1.02, (o[1] / n) * 1.02]
      })
      if (!v) return
      x.beginPath()
      Q.forEach((o) => x.lineTo(X + o[0] * R, Y + o[1] * R))
      x.closePath()
      x.fillStyle = ME
      x.fill()
      x.lineWidth = Math.max(1.4, R * 0.02)
      x.strokeStyle = '#04301f'
      x.stroke()
    })
    ;[
      [-60, -15],
      [-48, -23],
      [-3, 7],
      [37, 0],
      [78, 20],
      [105, 35],
      [135, -25],
      [-100, 40],
      [10, 50],
    ].forEach(([l, f]) => {
      const o = orto((l * Math.PI) / 180, (f * Math.PI) / 180, l0, f0)
      if (o[2] > 0.15) {
        x.fillStyle = LA
        x.beginPath()
        x.arc(X + o[0] * R, Y + o[1] * R, R * 0.026, 0, 7)
        x.fill()
      }
    })
    /* tinta presa ao mapa: gira com ele e se aperta perto da borda */
    ;[false, true].forEach((cl) => {
      x.fillStyle = cl ? 'rgb(255 250 226/.3)' : 'rgb(3 26 30/.5)'
      x.beginPath()
      pintas.forEach(([l, f, t, k]) => {
        if (k !== cl) return
        const o = orto(l, f, l0, f0)
        if (o[2] < 0.06) return
        const a = R * 0.0075 * t
        x.moveTo(X + o[0] * R + a, Y + o[1] * R)
        x.arc(X + o[0] * R, Y + o[1] * R, a, 0, 7)
      })
      x.fill()
    })
    const ga = x.globalAlpha
    x.globalAlpha = ga * 0.6
    x.fillStyle = grao(x, X - l0 * R, Y)
    x.fillRect(X - R, Y - R, R * 2, R * 2)
    x.globalAlpha = ga
    /* volume: luz em cima, sombra na borda */
    const sb = x.createRadialGradient(X - R * 0.4, Y - R * 0.46, 0, X, Y, R)
    sb.addColorStop(0, 'rgb(255 250 225/.24)')
    sb.addColorStop(0.45, 'rgb(2 22 26/0)')
    sb.addColorStop(1, 'rgb(2 18 24/.66)')
    x.fillStyle = sb
    x.fillRect(X - R, Y - R, R * 2, R * 2)
    x.restore()
    x.beginPath()
    x.arc(X, Y, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * tr)
    x.lineWidth = Math.max(2, R * 0.045)
    x.strokeStyle = CR
    x.stroke()
    x.restore()
  }
  /* alfinete no Rio Grande do Norte */
  const n = orto((-35.4 * Math.PI) / 180, (-5.8 * Math.PI) / 180, l0, f0),
    nx = X + n[0] * R,
    ny = Y + n[1] * R,
    kp = seg(t, 4.2, 4.7),
    fp = 1 - seg(t, 5.9, 6.3)
  if (kp > 0 && fp > 0) {
    x.save()
    x.globalAlpha = fp
    x.strokeStyle = LA
    x.lineWidth = 2
    const k = (t - 4.65) / 1.1
    if (k > 0 && k < 1) {
      x.globalAlpha = (1 - k) * fp
      x.beginPath()
      x.arc(nx, ny, sai(k) * R * 0.36, 0, 7)
      x.stroke()
    }
    x.globalAlpha = fp
    const a = R * 0.13,
      yy = ny - (1 - mola(kp)) * R * 0.9
    x.fillStyle = LA
    x.beginPath()
    x.moveTo(nx, yy)
    x.quadraticCurveTo(nx - a, yy - a * 1.3, nx - a, yy - a * 2)
    x.arc(nx, yy - a * 2, a, Math.PI, 0)
    x.quadraticCurveTo(nx + a, yy - a * 1.3, nx, yy)
    x.fill()
    corpo(x, nx, yy - a * 1.7, a * 1.4, 0.9)
    x.fillStyle = '#5c1512'
    x.beginPath()
    x.arc(nx, yy - a * 2, a * 0.4, 0, 7)
    x.fill()
    x.restore()
  }
  /* globo da logo e a cruz que sai dele */
  const gl = tinta('logo-globo', CR),
    kg = seg(t, 5.95, 6.5)
  if (gl && kg > 0) {
    x.globalAlpha = kg
    x.drawImage(gl, sx, sy, 702 * q, 1067 * q)
    x.globalAlpha = 1
  }
  const cz = tinta('logo-cruz', CR),
    cl = tinta('logo-cruz', LA)
  if (cz && cl)
    for (let i = 0; i < 5; i++) {
      const a = 6.55 + i * 0.15,
        k = (i === 4 ? mola : sai)(seg(t, a, a + (i === 4 ? 0.75 : 0.4)))
      if (k <= 0) continue
      const w = cz.width / 5,
        d = (1 - k) * (i === 4 ? 300 : 70) * q,
        qx = sx + 340 * q - d * 0.75,
        qy = sy + d,
        g = 1 - seg(t, a + 0.5, a + 1.3)
      x.globalAlpha = lim(k * 2)
      x.drawImage(cz, w * i, 0, w, cz.height, qx, qy, 362 * q, 345 * q)
      if (g > 0) {
        x.globalAlpha = lim(k * 2) * g
        x.drawImage(cl, w * i, 0, w, cz.height, qx, qy, 362 * q, 345 * q)
      }
      x.globalAlpha = 1
    }
  nome(x, W / 2, H * 0.78, Math.min(H * 0.18, W * 0.21), t, 7.3, 1)
}
