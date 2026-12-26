/* Caminho de uma estrela com n pontas, raio de fora R e raio de dentro r */
export function estrela(n, R, r) {
  let d = ''
  for (let i = 0; i < n * 2; i++) {
    const a = (Math.PI * i) / n - Math.PI / 2
    const q = i % 2 ? r : R
    d += `${i ? 'L' : 'M'}${(q * Math.cos(a)).toFixed(1)} ${(q * Math.sin(a)).toFixed(1)}`
  }
  return `${d}Z`
}

/* Sorteio com semente: o jardim e a trepadeira saem sempre iguais */
export function sorteio(semente) {
  let s = semente
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

/* Ajusta o canvas ao tamanho na tela. Devolve null quando ele está escondido */
export function preparaCanvas(canvas, nitidez = Math.min(2, window.devicePixelRatio || 1)) {
  const W = canvas.clientWidth
  const H = canvas.clientHeight
  if (!W) return null
  const w = Math.round(W * nitidez)
  const h = Math.round(H * nitidez)
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w
    canvas.height = h
  }
  const x = canvas.getContext('2d')
  x.setTransform(nitidez, 0, 0, nitidez, 0, 0)
  return { x, W, H }
}
