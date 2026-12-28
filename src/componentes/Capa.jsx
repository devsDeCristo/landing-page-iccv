import { useRef } from 'react'
import { useTinta } from '../hooks/useTinta'
import { estrela } from '../lib/desenho'

const E4 = ({ x, y, s }) => <use href="#e4" transform={`translate(${x} ${y}) scale(${s})`} />
const conta = (n, f) => Array.from({ length: n }, (_, i) => f(i))

/* Desenhos das capas: recebem a cor de fundo (a) e a cor do desenho (b) */
const desenhos = {
  sol: (a, b) => (
    <>
      <circle cx="200" cy="130" r="104" fill={b} />
      <path transform="translate(200 130)" d={estrela(14, 92, 54)} fill={a} />
      <circle cx="200" cy="130" r="26" fill={b} />
    </>
  ),
  folhas: () =>
    conta(9, (i) => (
      <use key={i} href="#folha-g" transform={`translate(200 130) rotate(${i * 40}) scale(1.75)`} opacity={i % 2 ? 0.72 : 1} />
    )),
  arcos: (a, b) =>
    conta(5, (i) => (
      <circle
        key={i}
        cx="200"
        cy="130"
        r={34 + i * 34}
        fill="none"
        stroke={b}
        strokeWidth="13"
        strokeDasharray={`${(34 + i * 34) * 3.5} 400`}
        transform={`rotate(${i * 52} 200 130)`}
      />
    )),
  toca: (a, b) => (
    <>
      {conta(4, (i) => (
        <circle
          key={i}
          cx="200"
          cy="130"
          r={62 + i * 32}
          fill="none"
          stroke={b}
          strokeWidth="11"
          strokeDasharray={`${(62 + i * 32) * 4.4} 900`}
          transform={`rotate(${i * 64 - 30} 200 130)`}
        />
      ))}
      <path d="M182 101Q182 93 189 97L235 125Q242 130 235 135L189 163Q182 167 182 159Z" fill="#ffb163" />
    </>
  ),
  estrelas: () => (
    <>
      <E4 x={200} y={130} s={92} />
      <E4 x={92} y={66} s={34} />
      <E4 x={318} y={78} s={26} />
      <E4 x={310} y={200} s={44} />
      <E4 x={84} y={204} s={20} />
    </>
  ),
  luas: () =>
    conta(21, (i) => {
      const y = Math.floor(i / 7)
      const x = (i % 7) - 1
      return <path key={i} d={`M${x * 74 + (y % 2) * 37} ${y * 92 - 8}a44 44 0 0 1 0 88Z`} opacity={y % 2 ? 0.6 : 1} />
    }),
  linhas: (a, b) =>
    conta(7, (i) => {
      const r = 22 + i * 30
      const d = `M${200 - r} 130C${200 - r} ${130 - r * 1.3} ${200 + r * 0.4} ${130 - r * 0.8} ${200 + r} ${130 - r * 0.3}S${200 + r * 0.5} ${130 + r} 200 ${130 + r}S${200 - r} ${130 + r * 0.7} ${200 - r} 130Z`
      return <path key={i} d={d} fill="none" stroke={b} strokeWidth="7" />
    }),
}

export default function Capa({ desenho, cores: [fundo, frente] }) {
  const figura = useRef(null)
  useTinta(figura)
  return (
    <div className="capa" style={{ background: fundo }}>
      <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g ref={figura} className={desenho === 'luas' ? 'mv desl' : 'mv'} fill={frente}>
          {desenhos[desenho](fundo, frente)}
        </g>
      </svg>
    </div>
  )
}
