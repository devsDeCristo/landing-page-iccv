import { useMemo, useRef } from 'react'
import { useTinta } from '../hooks/useTinta'
import { estrela } from '../lib/desenho'
import { emRecesso } from '../lib/semana'
import { agoraEmFortaleza } from '../lib/tempo'

/* ---------- desenhos ---------- */
/* [x, y, escala, atraso, cor] de cada pessoa que brota na árvore do discipulado */
const pessoas = [
  [66, 122, 1.5, 0, '#ffb163'],
  [252, 66, 1, 0.9, '#7fd3a8'],
  [252, 180, 1, 0.9, '#ffc53d'],
  [408, 38, 0.72, 1.8, '#ffb163'],
  [408, 92, 0.72, 1.8, '#8fd0dc'],
  [408, 152, 0.72, 1.8, '#7fd3a8'],
  [408, 206, 0.72, 1.8, '#ffb163'],
]
const ramos = [
  ['M95 118C160 118 170 62 232 62', 0.3],
  ['M95 118C160 118 170 176 232 176', 0.3],
  ['M272 62C325 62 335 34 388 34', 1.2],
  ['M272 62C325 62 335 88 388 88', 1.2],
  ['M272 176C325 176 335 148 388 148', 1.2],
  ['M272 176C325 176 335 202 388 202', 1.2],
]
const Discipulos = () => (
  <svg viewBox="26 0 420 230" aria-hidden="true">
    <g fill="none" stroke="#f1f4e0" strokeWidth="4" strokeLinecap="round">
      {ramos.map(([d, atraso]) => (
        <path key={d} className="ramo" pathLength="100" d={d} style={{ animationDelay: `${atraso}s` }} />
      ))}
    </g>
    {pessoas.map(([x, y, escala, atraso, cor]) => (
      <g key={`${x} ${y}`} transform={`translate(${x} ${y}) scale(${escala})`}>
        <g className="broto" style={{ animationDelay: `${atraso}s` }}>
          <circle cy="-27" r="9" fill="#f1f4e0" />
          <path d="M-14 14V-2a14 14 0 0 1 28 0V14Z" fill={cor} />
        </g>
      </g>
    ))}
  </svg>
)
const Elos = () => (
  <svg viewBox="0 0 300 230" aria-hidden="true" fill="none" strokeWidth="22">
    <rect className="elo" x="14" y="80" width="170" height="74" rx="37" stroke="#ffc53d" />
    <rect className="elo b" x="116" y="80" width="170" height="74" rx="37" stroke="#f3e7cf" />
  </svg>
)
const Aneis = () => (
  <svg viewBox="0 0 300 230" aria-hidden="true">
    <g transform="translate(150 115) rotate(-90)">
      <circle className="anel" r="96" pathLength="100" stroke="#7fd3a8" />
      <circle className="anel" r="68" pathLength="100" stroke="#ffb163" style={{ animationDelay: '-2s' }} />
      <circle className="anel" r="40" pathLength="100" stroke="#f1f4e0" style={{ animationDelay: '-4s' }} />
    </g>
  </svg>
)
const Flor = () => (
  <svg viewBox="0 0 300 230" aria-hidden="true">
    <g transform="translate(150 115)">
      <g className="abre-flor">
        {Array.from({ length: 8 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 45})`}>
            <path
              className="anel petala"
              pathLength="100"
              d="M0-26C-34-52-28-96 0-104C28-96 34-52 0-26Z"
              stroke={i % 2 ? '#ffd9c2' : '#ffb163'}
              style={{ animationDelay: `${-0.35 * i}s` }}
            />
          </g>
        ))}
      </g>
      <circle className="anel" r="17" pathLength="100" stroke="#f1f4e0" transform="rotate(-90)" style={{ animationDelay: '-4s' }} />
    </g>
  </svg>
)
const Cacto = () => (
  <svg viewBox="0 0 300 230" aria-hidden="true">
    <g data-plano fill="none" stroke="#006b54" strokeWidth="42" strokeLinecap="round" strokeLinejoin="round">
      <path d="M150 226V56" />
      <path d="M150 164H86V112" strokeWidth="28" />
      <path d="M150 134H212V84" strokeWidth="28" />
    </g>
    <path d="M150 50V220M140 70V220M160 70V220" stroke="#7fd3a8" strokeWidth="2" strokeDasharray="3 9" fill="none" />
    <g fill="#8f1d18">
      <g transform="translate(150 32)">
        <path className="flor raio" d={estrela(8, 26, 11)} />
      </g>
      <g transform="translate(86 94)">
        <path className="flor raio" d={estrela(8, 17, 7)} style={{ animationDelay: '-1.6s' }} />
      </g>
      <g transform="translate(212 66)">
        <path className="flor raio" d={estrela(8, 17, 7)} style={{ animationDelay: '-3s' }} />
      </g>
    </g>
  </svg>
)

/* ---------- projetos: edite aqui ----------
   Com arte e noRecesso, o texto muda sozinho enquanto o encontro estiver no recesso de src/dados/agenda.js */
const projetos = [
  {
    nome: 'Discipulado',
    Desenho: Discipulos,
    texto:
      'Aprender a viver como Jesus caminhando junto com outras pessoas, e depois ajudar alguém a dar os mesmos passos. O Discipulado CNX é diferente do encontro semanal dos jovens.',
  },
  {
    nome: 'Conexão (CNX)',
    Desenho: Elos,
    texto: 'O encontro semanal de todos os jovens da igreja. Toda sexta-feira, para se conectar com Deus e uns com os outros.',
    arte: 'conexao',
    noRecesso:
      'O encontro semanal de todos os jovens da igreja, às sextas-feiras, para se conectar com Deus e uns com os outros. Em recesso por enquanto.',
  },
  {
    nome: 'Teleios',
    Desenho: Aneis,
    texto: 'O projeto de homens da igreja. O nome vem do grego e fala de maturidade, de algo que chega à sua forma completa.',
    quando: 'Quintas, 19h30, revezando com o Ezer',
  },
  {
    nome: 'Ezer',
    Desenho: Flor,
    texto:
      'O projeto de mulheres da igreja. O nome vem do hebraico e quer dizer ajuda, palavra que a Bíblia usa também para o socorro de Deus.',
    quando: 'Quintas, 19h30, revezando com o Teleios',
  },
  { nome: 'Projeto Cactus', Desenho: Cacto, texto: 'Ação social que leva cuidado a comunidades. Flor também nasce em terra seca.' },
]

function Projeto({ projeto: { nome, Desenho, texto, quando, arte, noRecesso }, ordem, agora }) {
  const cartao = useRef(null)
  useTinta(cartao)
  return (
    <div className="pj sobe vidro" ref={cartao} style={{ '--n': ordem }}>
      <Desenho />
      <div>
        <h3>{nome}</h3>
        <p>{arte && emRecesso(arte, agora) ? noRecesso : texto}</p>
        {quando && <p className="qd">{quando}</p>}
      </div>
    </div>
  )
}

export default function Projetos() {
  const agora = useMemo(agoraEmFortaleza, [])
  return (
    <section id="projetos">
      <div className="w">
        <h2 className="sobe rotulo">Onde a gente floresce</h2>
        <div className="tri">
          {projetos.map((p, i) => (
            <Projeto key={p.nome} projeto={p} ordem={i < 2 ? i : i - 2} agora={agora} />
          ))}
        </div>
      </div>
    </section>
  )
}
