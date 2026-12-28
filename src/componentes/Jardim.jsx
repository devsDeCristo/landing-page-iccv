import { useEffect, useMemo, useState } from 'react'
import { calmo } from '../lib/ambiente'
import { estrela, sorteio } from '../lib/desenho'

const VERDES = ['#006b54', '#032915', '#0b8468']

/* Sorteia as plantas que cabem na largura da tela */
function plantas(largura) {
  const sorte = sorteio(29)
  const n = Math.round(largura / 46)
  return Array.from({ length: n }, (_, i) => {
    const x = ((i + 0.5) * largura) / n + sorte() * 20 - 10
    const altura = 80 + sorte() * 165
    return {
      x,
      altura,
      cor: VERDES[i % 3],
      folhas: Math.floor(altura / 26),
      curva: sorte() * 24 - 12,
      flor: i % 4 === 1,
      atraso: (-(sorte() * 6)).toFixed(1),
    }
  })
}

function Planta({ x, altura, cor, folhas, curva, flor, atraso }) {
  return (
    <g className="pl" data-x={x} transform={`translate(${x} 270)`}>
      <g className="bal" style={{ '--a': `${atraso}s` }}>
        <path d={`M0 0Q${curva} ${-altura / 2} 0 ${-altura}`} stroke={cor} strokeWidth="4" fill="none" />
        {Array.from({ length: folhas }, (_, i) => {
          const k = i + 1
          let giro = k % 2 ? -32 : -148
          if (k === folhas) giro = -90
          return (
            <use
              key={k}
              href="#folha"
              fill={cor}
              transform={`translate(0 ${(-k * altura) / folhas}) rotate(${giro}) scale(${(0.72 - (0.3 * k) / folhas).toFixed(2)})`}
            />
          )
        })}
        {flor && (
          <g transform={`translate(0 ${-altura - 8})`}>
            <path d={estrela(9, 21, 10)} fill="#8f1d18" />
            <circle r="6" fill="#f1f4e0" />
          </g>
        )}
      </g>
    </g>
  )
}

/* As plantas se inclinam para longe do mouse */
export function inclinaJardim(e) {
  if (calmo) return
  document.querySelectorAll('#jardim .pl').forEach((p) => {
    const x = Number(p.dataset.x)
    const d = x - e.clientX
    const forca = Math.max(0, 1 - Math.abs(d) / 190)
    p.style.transform = `translate(${x}px,270px) rotate(${Math.sign(d) * forca * 16}deg)`
  })
}

export default function Jardim() {
  const [largura, setLargura] = useState(() => (import.meta.env.SSR ? 0 : document.documentElement.clientWidth))
  useEffect(() => {
    const mede = () => setLargura(document.documentElement.clientWidth)
    window.addEventListener('resize', mede)
    return () => window.removeEventListener('resize', mede)
  }, [])
  const lista = useMemo(() => plantas(largura), [largura])
  return (
    <svg id="jardim" aria-hidden="true">
      {lista.map((p) => (
        <Planta key={p.x} {...p} />
      ))}
    </svg>
  )
}
