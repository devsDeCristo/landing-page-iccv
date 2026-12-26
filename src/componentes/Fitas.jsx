import { useRef } from 'react'
import { useQuadros } from '../hooks/useQuadros'

/* Fita que corre sem parar: o texto aparece duas vezes e a posição recomeça na metade */
function Fita({ cor, frases, velocidade }) {
  const trilha = useRef(null)
  const x = useRef(0)
  useQuadros(trilha, (_, animado) => {
    if (!animado) return
    const metade = trilha.current.offsetWidth / 2
    x.current = (((x.current + velocidade) % metade) + metade) % metade
    trilha.current.style.transform = `translateX(${x.current - metade}px)`
  })
  const faixa = Array.from({ length: 5 }, (_, i) =>
    frases.map((f) => (
      <span key={`${f}${i}`}>
        {f}
        <svg viewBox="-1 -1 2 2">
          <use href="#e4" />
        </svg>
      </span>
    )),
  )
  return (
    <div className={`fita ${cor}`}>
      <div ref={trilha}>
        <span>{faixa}</span>
        <span>{faixa}</span>
      </div>
    </div>
  )
}

export default function Fitas() {
  return (
    <div className="fitas" aria-hidden="true">
      <Fita cor="f1" frases={['Aprender servindo', 'Ir amando']} velocidade={-0.7} />
      <Fita cor="f2" frases={['Igreja de Cristo Cidade Verde', 'Há lugar para você']} velocidade={0.7} />
    </div>
  )
}
