import { useEffect, useRef } from 'react'
import { calmo } from '../lib/ambiente'
import { sorteio } from '../lib/desenho'
import { useQuadros } from '../hooks/useQuadros'

const VERDES = ['#006b54', '#7fd3a8', '#0b8468', '#ffb163']
const lim = (k) => Math.max(0, Math.min(1, k))

/* Desenha o caule e as folhas dentro do svg e devolve o que a animação precisa */
function planta(svg) {
  const sorte = sorteio(11)
  const w = svg.clientWidth
  const h = svg.clientHeight
  const c = w * 0.5
  const A = w * 0.3
  const n = Math.max(4, Math.round(h / 210))
  const s = h / n
  /* nasce atrás das faixas */
  let d = `M${c} ${window.innerWidth <= 760 ? -128 : -200}`
  for (let i = 0; i < n; i++) {
    const l = i % 2 ? 1 : -1
    d += `C${c + l * A * 1.5} ${i * s + s * 0.25} ${c + l * A * 1.5} ${i * s + s * 0.75} ${c} ${(i + 1) * s}`
  }
  svg.innerHTML = `<path class="t" d="${d}"/>`
  const caule = svg.firstChild
  const comprimento = caule.getTotalLength()
  caule.style.strokeDasharray = comprimento
  const passo = w < 120 ? 64 : 56
  const tamanho = w < 120 ? 0.52 : 1.15
  const folhas = []
  for (let q = 70, i = 0; q < comprimento - 20; q += passo, i++) {
    const a = caule.getPointAtLength(q)
    const b = caule.getPointAtLength(q + 2)
    const e = document.createElementNS('http://www.w3.org/2000/svg', 'use')
    e.setAttribute('href', '#folha-g')
    e.setAttribute('fill', VERDES[i % 7 === 5 ? 3 : i % 3])
    svg.append(e)
    folhas.push({
      e,
      q: q / comprimento,
      x: a.x,
      y: a.y,
      giro: (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI + (i % 2 ? -58 : 58),
      escala: tamanho * (0.75 + sorte() * 0.45),
      fase: sorte() * 6,
    })
  }
  return { caule, comprimento, folhas }
}

/* Trepadeira da história: cresce conforme a leitura avança */
export default function Vinha() {
  const svg = useRef(null)
  const pe = useRef(null)
  const cresceu = useRef(calmo ? 1 : 0.06)

  const cresce = (t) => {
    if (!pe.current) return
    const { caule, comprimento, folhas } = pe.current
    const r = svg.current.getBoundingClientRect()
    const alvo = calmo ? 1 : Math.min(1, Math.max(0.06, (window.innerHeight * 0.82 - r.top) / r.height))
    cresceu.current += (alvo - cresceu.current) * 0.09
    const cr = cresceu.current
    caule.style.strokeDashoffset = comprimento * (1 - cr)
    folhas.forEach((f) => {
      const s = lim((cr - f.q) * 9 + 0.05)
      const z = s * s * (3 - 2 * s)
      const giro = f.giro + (1 - z) * 50 + Math.sin(t * 0.9 + f.fase) * 3.5
      f.e.setAttribute(
        'transform',
        `translate(${f.x.toFixed(1)} ${f.y.toFixed(1)}) rotate(${giro.toFixed(1)}) scale(${(z * f.escala).toFixed(3)})`,
      )
    })
  }

  useEffect(() => {
    let largura = window.innerWidth
    let montado = true
    const refaz = () => {
      if (!montado) return
      pe.current = planta(svg.current)
      cresce(0)
    }
    const aoMudar = () => {
      if (window.innerWidth === largura) return
      largura = window.innerWidth
      refaz()
    }
    refaz()
    document.fonts.ready.then(refaz)
    window.addEventListener('resize', aoMudar)
    return () => {
      montado = false
      window.removeEventListener('resize', aoMudar)
    }
  }, [])
  useQuadros(svg, cresce)

  return <svg id="vinha" ref={svg} aria-hidden="true" />
}
